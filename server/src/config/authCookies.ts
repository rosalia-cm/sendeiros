import type { CookieOptions, Response } from "express";

const cookieLifetimeMs = 24 * 60 * 60 * 1000;

export function getAuthCookieConfig(
  isProduction =
    process.env["NODE_ENV"] === "production" ||
    process.env["VERCEL"] === "1",
) {
  const sameSite = isProduction ? "none" as const : "lax" as const;
  const commonOptions: CookieOptions = {
    secure: isProduction,
    sameSite,
    path: "/",
    maxAge: cookieLifetimeMs,
  };

  return {
    sessionName: isProduction
      ? "__Host-sendeiros_session"
      : "sendeiros_session",
    csrfName: isProduction
      ? "__Host-sendeiros_csrf"
      : "sendeiros_csrf",
    sessionOptions: {
      ...commonOptions,
      httpOnly: true,
    } satisfies CookieOptions,
    csrfOptions: {
      ...commonOptions,
      httpOnly: false,
    } satisfies CookieOptions,
  };
}

export const authCookieConfig = getAuthCookieConfig();

export function clearAuthCookies(response: Response): void {
  const { maxAge: _sessionMaxAge, ...sessionOptions } =
    authCookieConfig.sessionOptions;
  const { maxAge: _csrfMaxAge, ...csrfOptions } =
    authCookieConfig.csrfOptions;

  response.clearCookie(authCookieConfig.sessionName, sessionOptions);
  response.clearCookie(authCookieConfig.csrfName, csrfOptions);
}
