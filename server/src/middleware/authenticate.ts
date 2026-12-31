import type { RequestHandler } from "express";
import { authCookieConfig, clearAuthCookies } from "../config/authCookies.js";
import { authenticateSessionToken } from "../services/sessionService.js";

export const authenticate: RequestHandler = async (req, res, next) => {
  const token = req.cookies?.[authCookieConfig.sessionName];
  const context = await authenticateSessionToken(token);

  if (context === undefined) {
    clearAuthCookies(res);
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  res.locals.authContext = context;
  next();
};
