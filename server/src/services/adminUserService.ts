import { IsolationLevel } from "@prisma/orm-postgres/runtime";
import { db } from "../config/prismaClient.js";
import type { User } from "../types/user.js";
import type { AdminUserUpdate } from "../validators/adminUserValidation.js";
import { toPublicUser } from "./userProjection.js";

export class ManagedUserNotFoundError extends Error {
  constructor() {
    super("Managed user was not found");
    this.name = "ManagedUserNotFoundError";
  }
}

export class AdminAccessChangedError extends Error {
  constructor() {
    super("Administrator access changed");
    this.name = "AdminAccessChangedError";
  }
}

export class LastActiveAdminError extends Error {
  constructor() {
    super("The last active administrator cannot be demoted or blocked");
    this.name = "LastActiveAdminError";
  }
}

export class SelfManagementError extends Error {
  constructor() {
    super("Administrators cannot change their own role or status");
    this.name = "SelfManagementError";
  }
}

export async function getManagedUsers(): Promise<User[]> {
  const users = await db.orm.public.User
    .orderBy((user) => user.id.asc())
    .all();

  return users.map(toPublicUser);
}

export async function updateManagedUser(
  targetUserId: number,
  actorUserId: number,
  update: AdminUserUpdate,
): Promise<User> {
  if (targetUserId === actorUserId) {
    throw new SelfManagementError();
  }

  return db.transaction(async (tx) => {
    const actor = await tx.orm.public.User.first({ id: actorUserId });
    if (actor === null || actor.role !== "admin" || actor.status !== "active") {
      throw new AdminAccessChangedError();
    }

    const target = await tx.orm.public.User
      .where({ id: targetUserId })
      .forUpdate()
      .first();

    if (target === null) {
      throw new ManagedUserNotFoundError();
    }

    const nextRole = update.role ?? target.role;
    const nextStatus = update.status ?? target.status;
    const removesActiveAdmin =
      target.role === "admin" &&
      target.status === "active" &&
      (nextRole !== "admin" || nextStatus !== "active");

    if (removesActiveAdmin) {
      const activeAdmins = await tx.orm.public.User
        .where({ role: "admin", status: "active" })
        .all();

      if (activeAdmins.length <= 1) {
        throw new LastActiveAdminError();
      }
    }

    if (nextRole === target.role && nextStatus === target.status) {
      return toPublicUser(target);
    }

    await tx.orm.public.User
      .where({ id: targetUserId })
      .updateAll({
        role: nextRole,
        status: nextStatus,
      });

    if (nextRole !== target.role || nextStatus === "blocked") {
      await tx.orm.public.Session
        .where({ userId: targetUserId, revokedAt: null })
        .updateAll({ revokedAt: new Date() });
    }

    const updated = await tx.orm.public.User.first({ id: targetUserId });
    if (updated === null) {
      throw new ManagedUserNotFoundError();
    }

    return toPublicUser(updated);
  }, { isolationLevel: IsolationLevel.Serializable });
}
