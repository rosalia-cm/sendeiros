import type { NextFunction, Request, RequestHandler, Response } from "express";
import { authCookieConfig } from "../config/authCookies.js";
import {
  EmailAlreadyRegisteredError,
  registerUser,
  verifyLoginCredentials,
} from "../services/authService.js";
import { createSession, revokeSession, revokeSessionToken } from "../services/sessionService.js";
import type { AuthenticatedLocals } from "../types/auth.js";
import {
  validateLoginUser,
  validateRegisterUser,
} from "../validators/authValidation.js";
import { clearAuthCookies } from "../config/authCookies.js";

export async function register(
  req: Request,
  res: Response,
): Promise<void> {
  const validation = validateRegisterUser(req.body);

  if (!validation.valid) {
    res.status(400).json({
      message: "Datos de registro no válidos.",
      errors: validation.errors,
    });
    return;
  }

  res.setHeader("Cache-Control", "no-store");
  const { name, email, password } = validation.value;

  try {
    const user = await registerUser({ name, email, password });
    res.status(201).json(user);
  } catch (error) {
    if (!(error instanceof EmailAlreadyRegisteredError)) {
      throw error;
    }

    res.status(409).json({
      message: "El correo electrónico ya está registrado.",
      errors: [{
        field: "email",
        message: "Ya existe una cuenta con este correo electrónico.",
      }],
    });
  }
}

export const validateLoginRequest: RequestHandler = (
  req,
  res,
  next: NextFunction,
) => {
  const validation = validateLoginUser(req.body);

  if (!validation.valid) {
    res.status(400).json({
      message: "Datos de inicio de sesión no válidos.",
      errors: validation.errors,
    });
    return;
  }

  res.locals.loginInput = validation.value;
  next();
};

export async function login(
  req: Request,
  res: Response,
): Promise<void> {
  const input = res.locals.loginInput;
  if (input === undefined) {
    throw new Error("Login validation middleware was not executed");
  }

  res.setHeader("Cache-Control", "no-store");
  const user = await verifyLoginCredentials(input.email, input.password);

  if (user === null) {
    res.status(401).json({
      message: "Correo electrónico o contraseña incorrectos.",
    });
    return;
  }

  const tokens = await createSession(user.id);
  const previousToken = req.cookies?.[authCookieConfig.sessionName];
  if (typeof previousToken === "string") {
    await revokeSessionToken(previousToken);
  }

  res.cookie(
    authCookieConfig.sessionName,
    tokens.sessionToken,
    authCookieConfig.sessionOptions,
  );
  res.cookie(
    authCookieConfig.csrfName,
    tokens.csrfToken,
    authCookieConfig.csrfOptions,
  );
  res.status(200).json(user);
}

export function getCurrentUser(
  _req: Request,
  res: Response<unknown, AuthenticatedLocals>,
): void {
  const context = res.locals.authContext;
  if (context === undefined) {
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(context.user);
}

export async function logout(
  _req: Request,
  res: Response<unknown, AuthenticatedLocals>,
): Promise<void> {
  const context = res.locals.authContext;
  if (context === undefined) {
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  await revokeSession(context.sessionId);
  clearAuthCookies(res);
  res.setHeader("Cache-Control", "no-store");
  res.status(204).send();
}
