import type { Models } from "../prisma/contract.d.js";
import type { User } from "../types/user.js";

export function toPublicUser(
  record: Pick<
    Models.public_User,
    "id" | "name" | "email" | "role" | "status"
  >,
): User {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    status: record.status,
  };
}
