import type { ApiErrorDetail } from "../types/api.js";
import type { User } from "../types/user.js";

export interface AdminUserUpdate {
  role?: User["role"];
  status?: User["status"];
}

export type AdminUserUpdateValidation =
  | { valid: true; value: AdminUserUpdate }
  | { valid: false; errors: ApiErrorDetail[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function validateAdminUserUpdate(
  value: unknown,
): AdminUserUpdateValidation {
  if (!isRecord(value)) {
    return {
      valid: false,
      errors: [{
        field: "body",
        message: "Debes enviar un objeto JSON.",
      }],
    };
  }

  const errors: ApiErrorDetail[] = [];
  const allowedFields = new Set(["role", "status"]);

  for (const field of Object.keys(value)) {
    if (!allowedFields.has(field)) {
      errors.push({
        field,
        message: "Campo no permitido.",
      });
    }
  }

  const role = value["role"];
  const status = value["status"];
  const hasRole = role !== undefined;
  const hasStatus = status !== undefined;

  if (!hasRole && !hasStatus) {
    errors.push({
      field: "body",
      message: "Debes indicar role o status.",
    });
  }

  if (hasRole && role !== "user" && role !== "admin") {
    errors.push({
      field: "role",
      message: "El rol debe ser user o admin.",
    });
  }

  if (hasStatus && status !== "active" && status !== "blocked") {
    errors.push({
      field: "status",
      message: "El estado debe ser active o blocked.",
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const update: AdminUserUpdate = {};
  if (role === "user" || role === "admin") {
    update.role = role;
  }
  if (status === "active" || status === "blocked") {
    update.status = status;
  }

  return { valid: true, value: update };
}
