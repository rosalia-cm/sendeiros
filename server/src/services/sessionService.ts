import { db } from "../config/prismaClient.js";
import type { AuthenticatedContext } from "../types/auth.js";
import type { Models } from "../prisma/contract.d.js";
import { toPublicUser } from "./userProjection.js";
import { createOpaqueToken, hashToken, isOpaqueToken } from "../security/authTokens.js";
import {
  createSessionDeadlines,
  nextIdleExpiry,
} from "../security/sessionPolicy.js";

export interface IssuedSessionTokens {
  sessionToken: string;
  csrfToken: string;
}

export async function createSession(
  userId: number,
  now = new Date(),
): Promise<IssuedSessionTokens> {
  const sessionToken = createOpaqueToken();
  const csrfToken = createOpaqueToken();
  const deadlines = createSessionDeadlines(now);

  await db.orm.public.Session.create({
    tokenHash: hashToken(sessionToken),
    csrfTokenHash: hashToken(csrfToken),
    userId,
    lastSeenAt: now,
    idleExpiresAt: deadlines.idleExpiresAt,
    absoluteExpiresAt: deadlines.absoluteExpiresAt,
  });

  return { sessionToken, csrfToken };
}

async function revokeSessionRecord(
  session: Pick<Models.public_Session, "id" | "revokedAt">,
  now: Date,
): Promise<void> {
  if (session.revokedAt === null) {
    await db.orm.public.Session
      .where({ id: session.id, revokedAt: null })
      .updateFirst({ revokedAt: now });
  }
}

export async function authenticateSessionToken(
  token: unknown,
  now = new Date(),
): Promise<AuthenticatedContext | undefined> {
  if (!isOpaqueToken(token)) {
    return undefined;
  }

  const session = await db.orm.public.Session.first({
    tokenHash: hashToken(token),
  });

  if (session === null || session.revokedAt !== null) {
    return undefined;
  }

  const idleExpiresAt = nextIdleExpiry(now, session.absoluteExpiresAt);
  if (
    idleExpiresAt === undefined ||
    session.idleExpiresAt.getTime() <= now.getTime()
  ) {
    await revokeSessionRecord(session, now);
    return undefined;
  }

  const user = await db.orm.public.User.first({ id: session.userId });
  if (user === null || user.status !== "active") {
    await revokeSessionRecord(session, now);
    return undefined;
  }

  const renewedSession = await db.orm.public.Session
    .where({ id: session.id, revokedAt: null })
    .updateFirst({
      lastSeenAt: now,
      idleExpiresAt,
    });

  if (renewedSession === null) {
    return undefined;
  }

  return {
    sessionId: session.id,
    csrfTokenHash: session.csrfTokenHash,
    user: toPublicUser(user),
  };
}

export async function revokeSession(sessionId: number): Promise<void> {
  await db.orm.public.Session
    .where({ id: sessionId, revokedAt: null })
    .updateFirst({ revokedAt: new Date() });
}

export async function revokeSessionToken(token: unknown): Promise<void> {
  if (!isOpaqueToken(token)) {
    return;
  }

  const session = await db.orm.public.Session.first({
    tokenHash: hashToken(token),
  });

  if (session !== null) {
    await revokeSessionRecord(session, new Date());
  }
}
