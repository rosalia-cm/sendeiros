import type { RequestHandler } from "express";
import type { AuthenticatedLocals } from "../types/auth.js";

export const requireAdmin: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  Record<string, string>,
  AuthenticatedLocals
> = (_req, res, next) => {
  const context = res.locals.authContext;

  if (context === undefined) {
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  if (context.user.role !== "admin") {
    res.status(403).json({ message: "Permisos insuficientes." });
    return;
  }

  next();
};
