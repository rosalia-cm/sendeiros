import { createHmac } from "node:crypto";
import type { RequestHandler } from "express";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

interface LoginLimiters {
  byIp: Ratelimit;
  byEmail: Ratelimit;
}

let limiters: LoginLimiters | undefined;

function getLimiters(): LoginLimiters {
  if (limiters !== undefined) {
    return limiters;
  }

  const url = process.env["UPSTASH_REDIS_REST_URL"];
  const token = process.env["UPSTASH_REDIS_REST_TOKEN"];
  const key = process.env["AUTH_RATE_LIMIT_HMAC_KEY"];

  if (
    url === undefined ||
    token === undefined ||
    key === undefined ||
    Buffer.byteLength(key, "utf8") < 32
  ) {
    throw new Error("Login rate limiter configuration is missing");
  }

  const redis = new Redis({ url, token });
  limiters = {
    byIp: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(30, "15 m"),
      prefix: "sendeiros:auth:login:ip",
      ephemeralCache: false,
    }),
    byEmail: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(8, "15 m"),
      prefix: "sendeiros:auth:login:email",
      ephemeralCache: false,
    }),
  };

  return limiters;
}

function limitKey(kind: string, value: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`${kind}:${value}`)
    .digest("hex");
}

function sendRateLimitResponse(
  res: Parameters<RequestHandler>[1],
  resetAt: number,
): void {
  const seconds = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  res.setHeader("Retry-After", String(seconds));
  res.status(429).json({
    message: "Demasiados intentos. Inténtalo de nuevo más tarde.",
  });
}

export const loginRateLimit: RequestHandler = async (req, res, next) => {
  try {
    const configuredLimiters = getLimiters();
    const secret = process.env["AUTH_RATE_LIMIT_HMAC_KEY"];

    if (secret === undefined) {
      throw new Error("Login rate limiter configuration is missing");
    }

    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const ipResult = await configuredLimiters.byIp.limit(
      limitKey("ip", ip, secret),
    );

    if (!ipResult.success) {
      sendRateLimitResponse(res, ipResult.reset);
      return;
    }

    const email = res.locals.loginInput?.email;
    if (email !== undefined) {
      const emailResult = await configuredLimiters.byEmail.limit(
        limitKey("email", email, secret),
      );

      if (!emailResult.success) {
        sendRateLimitResponse(res, emailResult.reset);
        return;
      }
    }
  } catch (error) {
    const code = error instanceof Error ? error.name : "UnknownError";
    console.error("Login rate limiter unavailable", { code });
    res.status(503).json({
      message: "El inicio de sesión no está disponible temporalmente.",
    });
    return;
  }

  next();
};
