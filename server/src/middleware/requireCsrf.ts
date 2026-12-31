import type { RequestHandler } from "express";
import { authCookieConfig } from "../config/authCookies.js";
import { csrfTokenMatches } from "../security/authTokens.js";
import type { AuthenticatedLocals } from "../types/auth.js";

export const requireCsrf: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  Record<string, string>,
  AuthenticatedLocals
> = (req, res, next) => {
  const context = res.locals.authContext;
  const cookieToken = req.cookies?.[authCookieConfig.csrfName];
  const headerToken = req.get("x-csrf-token");

  if (context === undefined) {
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  if (
    typeof cookieToken !== "string" ||
    headerToken === undefined ||
    !csrfTokenMatches(cookieToken, headerToken, context.csrfTokenHash)
  ) {
    res.status(403).json({ message: "Solicitud CSRF no válida." });
    return;
  }

  next();
};
