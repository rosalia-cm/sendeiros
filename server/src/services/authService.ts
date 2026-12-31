import argon2, { type HashOptions } from "argon2";
import { db } from "../config/prismaClient.js";
import type { RegisterUserInput, User } from "../types/user.js";
import { toPublicUser } from "./userProjection.js";

const passwordHashOptions: HashOptions = {
  type: argon2.argon2id,
  memoryCost: 19 * 1024,
  timeCost: 2,
  parallelism: 1,
};

export class EmailAlreadyRegisteredError extends Error {
  constructor() {
    super("Email is already registered");
    this.name = "EmailAlreadyRegisteredError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isEmailUniqueViolation(error: unknown): boolean {
  let current: unknown = error;

  for (let depth = 0; depth < 4; depth += 1) {
    if (!isRecord(current)) {
      return false;
    }

    if (
      current["code"] === "23505" &&
      current["constraint"] === "User_email_key"
    ) {
      return true;
    }

    current = current["cause"];
  }

  return false;
}

export async function registerUser(
  input: RegisterUserInput,
): Promise<User> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const existingUser = await db.orm.public.User.first({ email });

  if (existingUser !== null) {
    throw new EmailAlreadyRegisteredError();
  }

  const passwordHash = await argon2.hash(input.password, passwordHashOptions);

  try {
    const record = await db.orm.public.User.create({
      name,
      email,
      passwordHash,
      role: "user",
      status: "active",
    });

    return toPublicUser(record);
  } catch (error) {
    if (isEmailUniqueViolation(error)) {
      throw new EmailAlreadyRegisteredError();
    }

    throw error;
  }
}

export async function verifyLoginCredentials(
  email: string,
  password: string,
): Promise<User | null> {
  const record = await db.orm.public.User.first({ email });

  if (record === null) {
    await argon2.hash(password, passwordHashOptions);
    return null;
  }

  const passwordMatches = await argon2.verify(record.passwordHash, password);
  if (!passwordMatches || record.status !== "active") {
    return null;
  }

  const currentRecord = await db.orm.public.User.first({ id: record.id });
  if (currentRecord === null || currentRecord.status !== "active") {
    return null;
  }

  return toPublicUser(currentRecord);
}
