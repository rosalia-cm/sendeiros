import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createOpaqueToken,
  csrfTokenMatches,
  hashToken,
  isOpaqueToken,
} from "../dist/security/authTokens.js";
import { getAuthCookieConfig } from "../dist/config/authCookies.js";
import {
  createSessionDeadlines,
  nextIdleExpiry,
  SESSION_ABSOLUTE_TIMEOUT_MS,
  SESSION_IDLE_TIMEOUT_MS,
} from "../dist/security/sessionPolicy.js";
import { validateLoginUser } from "../dist/validators/authValidation.js";
import { validateAdminUserUpdate } from "../dist/validators/adminUserValidation.js";
import { loginRateLimit } from "../dist/middleware/loginRateLimit.js";
import { requireAdmin } from "../dist/middleware/requireAdmin.js";
import { requireCsrf } from "../dist/middleware/requireCsrf.js";
import { validateOrigin } from "../dist/middleware/validateOrigin.js";
import { toPublicUser } from "../dist/services/userProjection.js";

function createResponse(locals = {}) {
  return {
    headers: {},
    locals,
    statusCode: 0,
    body: undefined,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("opaque session and CSRF tokens are random, URL-safe, and stored as hashes", () => {
  const token = createOpaqueToken();
  const csrf = createOpaqueToken();

  assert.notEqual(token, csrf);
  assert.equal(isOpaqueToken(token), true);
  assert.equal(isOpaqueToken(`${token}x`), false);
  assert.match(hashToken(token), /^[a-f0-9]{64}$/);
  assert.notEqual(hashToken(token), token);
  assert.equal(csrfTokenMatches(csrf, csrf, hashToken(csrf)), true);
  assert.equal(csrfTokenMatches(csrf, `${csrf}x`, hashToken(csrf)), false);
  assert.equal(csrfTokenMatches(csrf, csrf, hashToken(token)), false);
});

test("session idle expiry slides but never exceeds the 24-hour absolute expiry", () => {
  const now = new Date("2026-12-31T12:00:00.000Z");
  const deadlines = createSessionDeadlines(now);

  assert.equal(
    deadlines.idleExpiresAt.getTime() - now.getTime(),
    SESSION_IDLE_TIMEOUT_MS,
  );
  assert.equal(
    deadlines.absoluteExpiresAt.getTime() - now.getTime(),
    SESSION_ABSOLUTE_TIMEOUT_MS,
  );
  assert.equal(
    nextIdleExpiry(now, deadlines.absoluteExpiresAt)?.getTime(),
    now.getTime() + SESSION_IDLE_TIMEOUT_MS,
  );

  const nearAbsoluteExpiry = new Date(
    deadlines.absoluteExpiresAt.getTime() - 5 * 60 * 1000,
  );
  assert.equal(
    nextIdleExpiry(nearAbsoluteExpiry, deadlines.absoluteExpiresAt)?.getTime(),
    deadlines.absoluteExpiresAt.getTime(),
  );
  assert.equal(
    nextIdleExpiry(deadlines.absoluteExpiresAt, deadlines.absoluteExpiresAt),
    undefined,
  );
});

test("cookie configuration separates local HTTP from production HTTPS", () => {
  const development = getAuthCookieConfig(false);
  const production = getAuthCookieConfig(true);

  assert.equal(development.sessionOptions.httpOnly, true);
  assert.equal(development.sessionOptions.secure, false);
  assert.equal(development.sessionOptions.sameSite, "lax");
  assert.equal(development.sessionOptions.domain, undefined);

  assert.equal(production.sessionName.startsWith("__Host-"), true);
  assert.equal(production.sessionOptions.httpOnly, true);
  assert.equal(production.sessionOptions.secure, true);
  assert.equal(production.sessionOptions.sameSite, "none");
  assert.equal(production.sessionOptions.path, "/");
  assert.equal(production.sessionOptions.domain, undefined);
  assert.equal(production.csrfOptions.httpOnly, false);

  const previousNodeEnv = process.env["NODE_ENV"];
  const previousVercel = process.env["VERCEL"];
  try {
    process.env["NODE_ENV"] = "development";
    process.env["VERCEL"] = "1";
    assert.equal(getAuthCookieConfig().sessionOptions.secure, true);
  } finally {
    if (previousNodeEnv === undefined) {
      delete process.env["NODE_ENV"];
    } else {
      process.env["NODE_ENV"] = previousNodeEnv;
    }
    if (previousVercel === undefined) {
      delete process.env["VERCEL"];
    } else {
      process.env["VERCEL"] = previousVercel;
    }
  }
});

test("login validator normalizes email and rejects extra fields", () => {
  const valid = validateLoginUser({
    email: "  PERSON@example.test ",
    password: "synthetic-password",
  });
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.deepEqual(valid.value, {
      email: "person@example.test",
      password: "synthetic-password",
    });
  }

  assert.equal(validateLoginUser({
    email: "person@example.test",
    password: "synthetic-password",
    role: "admin",
  }).valid, false);
  assert.equal(validateLoginUser({ email: "invalid", password: "" }).valid, false);
});

test("admin user validator accepts only role and status values", () => {
  assert.deepEqual(validateAdminUserUpdate({ status: "blocked" }), {
    valid: true,
    value: { status: "blocked" },
  });
  assert.equal(validateAdminUserUpdate({ role: "owner" }).valid, false);
  assert.equal(validateAdminUserUpdate({ role: "admin", id: 1 }).valid, false);
  assert.equal(validateAdminUserUpdate({}).valid, false);
});

test("public user projection omits password, session, and timestamp fields", () => {
  const user = toPublicUser({
    id: 12,
    name: "QA",
    email: "qa@example.test",
    role: "user",
    status: "active",
    passwordHash: "$argon2id$synthetic",
    sessions: [{ tokenHash: "synthetic-token-hash" }],
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  assert.deepEqual(user, {
    id: 12,
    name: "QA",
    email: "qa@example.test",
    role: "user",
    status: "active",
  });
});

test("CSRF and admin middleware reject missing or insufficient context", () => {
  const csrfResponse = createResponse();
  let csrfNextCalled = false;
  requireCsrf(
    { cookies: {}, get: () => undefined },
    csrfResponse,
    () => {
      csrfNextCalled = true;
    },
  );
  assert.equal(csrfResponse.statusCode, 401);
  assert.equal(csrfNextCalled, false);

  const adminResponse = createResponse({
    authContext: {
      user: { id: 3, name: "User", email: "user@example.test", role: "user", status: "active" },
      sessionId: 1,
      csrfTokenHash: hashToken("synthetic-csrf"),
    },
  });
  let adminNextCalled = false;
  requireAdmin(
    {},
    adminResponse,
    () => {
      adminNextCalled = true;
    },
  );
  assert.equal(adminResponse.statusCode, 403);
  assert.equal(adminNextCalled, false);
});

test("Origin middleware rejects origins outside the allowlist", () => {
  const response = createResponse();
  let nextCalled = false;

  validateOrigin(
    { get: () => "https://attacker.invalid" },
    response,
    () => {
      nextCalled = true;
    },
  );

  assert.equal(response.statusCode, 403);
  assert.equal(nextCalled, false);
});

test("login rate limiter fails closed if shared Redis credentials are absent", async () => {
  delete process.env["UPSTASH_REDIS_REST_URL"];
  delete process.env["UPSTASH_REDIS_REST_TOKEN"];
  delete process.env["AUTH_RATE_LIMIT_HMAC_KEY"];

  const response = createResponse();
  let nextCalled = false;

  await loginRateLimit(
    {
      ip: "127.0.0.1",
      socket: { remoteAddress: "127.0.0.1" },
      body: {},
    },
    response,
    () => {
      nextCalled = true;
    },
  );

  assert.equal(nextCalled, false);
  assert.equal(response.statusCode, 503);
  assert.deepEqual(response.body, {
    message: "El inicio de sesión no está disponible temporalmente.",
  });
});
