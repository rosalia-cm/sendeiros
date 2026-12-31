import type { User } from "./user.js";

export interface AuthenticatedContext {
  user: User;
  sessionId: number;
  csrfTokenHash: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthenticatedLocals extends Record<string, unknown> {
  authContext?: AuthenticatedContext;
  loginInput?: LoginInput;
}

declare module "express-serve-static-core" {
  interface Locals {
    authContext?: AuthenticatedContext;
    loginInput?: LoginInput;
  }
}

export {};
