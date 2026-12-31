import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const tokenPattern = /^[A-Za-z0-9_-]{43}$/;

export function createOpaqueToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function isOpaqueToken(value: unknown): value is string {
  return typeof value === "string" && tokenPattern.test(value);
}

export function csrfTokenMatches(
  cookieToken: string,
  headerToken: string,
  expectedHash: string,
): boolean {
  const cookieBytes = Buffer.from(cookieToken);
  const headerBytes = Buffer.from(headerToken);

  if (
    cookieBytes.length !== headerBytes.length ||
    !timingSafeEqual(cookieBytes, headerBytes)
  ) {
    return false;
  }

  const actualHash = Buffer.from(hashToken(headerToken));
  const storedHash = Buffer.from(expectedHash);

  return (
    actualHash.length === storedHash.length &&
    timingSafeEqual(actualHash, storedHash)
  );
}
