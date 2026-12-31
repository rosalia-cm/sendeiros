import type { Models } from "../prisma/contract.d.js";

export type User = Pick<
  Models.public_User,
  "id" | "name" | "email" | "role" | "status"
>;

export type RegisterUserInput = Pick<User, "name" | "email"> & {
  password: string;
};
