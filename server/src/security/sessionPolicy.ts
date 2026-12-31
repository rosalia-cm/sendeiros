export const SESSION_IDLE_TIMEOUT_MS = 30 * 60 * 1000;
export const SESSION_ABSOLUTE_TIMEOUT_MS = 24 * 60 * 60 * 1000;

export interface SessionDeadlines {
  idleExpiresAt: Date;
  absoluteExpiresAt: Date;
}

export function createSessionDeadlines(now: Date): SessionDeadlines {
  return {
    idleExpiresAt: new Date(now.getTime() + SESSION_IDLE_TIMEOUT_MS),
    absoluteExpiresAt: new Date(now.getTime() + SESSION_ABSOLUTE_TIMEOUT_MS),
  };
}

export function nextIdleExpiry(
  now: Date,
  absoluteExpiresAt: Date,
): Date | undefined {
  if (absoluteExpiresAt.getTime() <= now.getTime()) {
    return undefined;
  }

  return new Date(
    Math.min(
      now.getTime() + SESSION_IDLE_TIMEOUT_MS,
      absoluteExpiresAt.getTime(),
    ),
  );
}
