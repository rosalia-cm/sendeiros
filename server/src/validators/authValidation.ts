import type { ApiErrorDetail } from "../types/api.js";

export interface RegisterUserBody {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginUserBody {
  email: string;
  password: string;
}

export type RegisterUserValidation =
  | { valid: true; value: RegisterUserBody }
  | { valid: false; errors: ApiErrorDetail[] };

export type LoginUserValidation =
  | { valid: true; value: LoginUserBody }
  | { valid: false; errors: ApiErrorDetail[] };

const allowedFields = new Set([
  "name",
  "email",
  "password",
  "confirmPassword",
]);
const allowedLoginFields = new Set(["email", "password"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maximumNameLength = 100;
const maximumPasswordBytes = 1024;

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function hasRegisterUserStringFields(
  value: Record<string, unknown>,
): value is Record<
  "name" | "email" | "password" | "confirmPassword",
  string
> {
  return (
    typeof value["name"] === "string" &&
    typeof value["email"] === "string" &&
    typeof value["password"] === "string" &&
    typeof value["confirmPassword"] === "string"
  );
}

export function validateRegisterUser(
  value: unknown,
): RegisterUserValidation {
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

  for (const field of Object.keys(value)) {
    if (!allowedFields.has(field)) {
      errors.push({
        field,
        message: "Campo no permitido.",
      });
    }
  }

  const name = value["name"];
  const email = value["email"];
  const password = value["password"];
  const confirmPassword = value["confirmPassword"];

  if (typeof name !== "string" || name.trim().length === 0) {
    errors.push({
      field: "name",
      message: "El nombre es obligatorio.",
    });
  } else if (Array.from(name.trim()).length > maximumNameLength) {
    errors.push({
      field: "name",
      message: "El nombre no puede superar los 100 caracteres.",
    });
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    errors.push({
      field: "email",
      message: "El correo electrónico es obligatorio.",
    });
  } else {
    const normalizedEmail = email.trim();

    if (
      normalizedEmail.length > 254 ||
      !emailPattern.test(normalizedEmail)
    ) {
      errors.push({
        field: "email",
        message: "Introduce un correo electrónico válido.",
      });
    }
  }

  if (typeof password !== "string" || password.length < 8) {
    errors.push({
      field: "password",
      message: "La contraseña debe tener al menos 8 caracteres.",
    });
  } else if (Buffer.byteLength(password, "utf8") > maximumPasswordBytes) {
    errors.push({
      field: "password",
      message: "La contraseña supera el tamaño máximo permitido.",
    });
  }

  if (typeof confirmPassword !== "string") {
    errors.push({
      field: "confirmPassword",
      message: "Debes confirmar la contraseña.",
    });
  } else if (
    typeof password === "string" &&
    confirmPassword !== password
  ) {
    errors.push({
      field: "confirmPassword",
      message: "Las contraseñas no coinciden.",
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  if (!hasRegisterUserStringFields(value)) {
    return {
      valid: false,
      errors: [{
        field: "body",
        message: "Los datos de registro no son válidos.",
      }],
    };
  }

  return {
    valid: true,
    value: {
      name: value["name"].trim(),
      email: value["email"].trim().toLowerCase(),
      password: value["password"],
      confirmPassword: value["confirmPassword"],
    },
  };
}

export function validateLoginUser(value: unknown): LoginUserValidation {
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

  for (const field of Object.keys(value)) {
    if (!allowedLoginFields.has(field)) {
      errors.push({
        field,
        message: "Campo no permitido.",
      });
    }
  }

  const email = value["email"];
  const password = value["password"];
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (
    typeof email !== "string" ||
    normalizedEmail.length === 0 ||
    normalizedEmail.length > 254 ||
    !emailPattern.test(normalizedEmail)
  ) {
    errors.push({
      field: "email",
      message: "Introduce un correo electrónico válido.",
    });
  }

  if (
    typeof password !== "string" ||
    password.length === 0 ||
    Buffer.byteLength(password, "utf8") > maximumPasswordBytes
  ) {
    errors.push({
      field: "password",
      message: "La contraseña no es válida.",
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  if (typeof password !== "string") {
    return {
      valid: false,
      errors: [{
        field: "password",
        message: "La contraseña no es válida.",
      }],
    };
  }

  return {
    valid: true,
    value: {
      email: normalizedEmail,
      password,
    },
  };
}
