import type { Request, Response } from "express";
import {
  AdminAccessChangedError,
  LastActiveAdminError,
  ManagedUserNotFoundError,
  SelfManagementError,
  getManagedUsers,
  updateManagedUser,
} from "../services/adminUserService.js";
import type { AuthenticatedLocals } from "../types/auth.js";
import { validateAdminUserUpdate } from "../validators/adminUserValidation.js";

export async function listManagedUsers(
  _req: Request,
  res: Response,
): Promise<void> {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(await getManagedUsers());
}

export async function updateManagedUserController(
  req: Request,
  res: Response<unknown, AuthenticatedLocals>,
): Promise<void> {
  const targetUserId = Number(req.params["id"]);
  if (!Number.isSafeInteger(targetUserId) || targetUserId <= 0) {
    res.status(400).json({ message: "Identificador de usuario no válido." });
    return;
  }

  const validation = validateAdminUserUpdate(req.body);
  if (!validation.valid) {
    res.status(400).json({
      message: "Datos de usuario no válidos.",
      errors: validation.errors,
    });
    return;
  }

  const actor = res.locals.authContext;
  if (actor === undefined) {
    res.status(401).json({ message: "Autenticación requerida." });
    return;
  }

  try {
    const user = await updateManagedUser(
      targetUserId,
      actor.user.id,
      validation.value,
    );
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(user);
  } catch (error) {
    if (error instanceof ManagedUserNotFoundError) {
      res.status(404).json({ message: "Usuario no encontrado." });
      return;
    }
    if (error instanceof LastActiveAdminError) {
      res.status(409).json({
        message: "No se puede bloquear o degradar al último administrador activo.",
      });
      return;
    }
    if (error instanceof SelfManagementError) {
      res.status(403).json({
        message: "No puedes modificar tu propio rol o estado.",
      });
      return;
    }
    if (error instanceof AdminAccessChangedError) {
      res.status(403).json({ message: "Permisos insuficientes." });
      return;
    }

    throw error;
  }
}
