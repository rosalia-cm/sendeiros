import type {
    CreateActivityInput,
    UpdateActivityInput,
} from "../types/activity.js";

import type {
    ApiErrorDetail,
} from "../types/api.js";

// Campos que puede recibir la API
const activityFields = [
    "title",
    "summary",
    "description",
    "date",
    "location",
    "trailDescription",
    "distanceKm",
    "difficulty",
    "trailType",
    "capacity",
    "imageUrls",
    "externalLinks",
] as const;

// Comprobar si recibimos un objeto JSON
function isObject(
    value: unknown
): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

// Comprobar cadenas no vacías
function isNonEmptyString(value: unknown): boolean {
    return (
        typeof value === "string" &&
        value.trim().length > 0
    );
}

// Comprobar fechas ISO 8601 con zona horaria
function isValidDate(value: unknown): boolean {
    if (typeof value !== "string") {
        return false;
    }

    const isoPattern =
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

    return (
        isoPattern.test(value) &&
        !Number.isNaN(Date.parse(value))
    );
}

// Comprobar enlaces HTTP o HTTPS
function isValidUrl(value: unknown): boolean {
    if (typeof value !== "string") {
        return false;
    }

    try {
        const url = new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );
    } catch {
        return false;
    }
}

// Validar un campo concreto
function validateField(
    field: string,
    value: unknown
): string | null {
    switch (field) {
        case "title":
        case "summary":
        case "description":
        case "location":
        case "trailDescription":
            return isNonEmptyString(value)
                ? null
                : "Este campo es obligatorio.";

        case "date":
            return isValidDate(value)
                ? null
                : "Introduce una fecha ISO 8601 válida.";

        case "distanceKm":
            return (
                typeof value === "number" &&
                Number.isFinite(value) &&
                value > 0
            )
                ? null
                : "La distancia debe ser mayor que 0.";

        case "difficulty":
            return (
                value === "Fácil" ||
                value === "Media" ||
                value === "Alta"
            )
                ? null
                : "La dificultad no es válida.";

        case "trailType":
            return (
                value === "lineal" ||
                value === "circular"
            )
                ? null
                : "El recorrido debe ser lineal o circular.";

        case "capacity":
            return (
                typeof value === "number" &&
                Number.isInteger(value) &&
                value > 0
            )
                ? null
                : "La capacidad debe ser un entero mayor que 0.";

        case "imageUrls":
            return (
                Array.isArray(value) &&
                value.every(isNonEmptyString)
            )
                ? null
                : "Las imágenes deben ser un array de cadenas.";

        case "externalLinks":
            return (
                Array.isArray(value) &&
                value.every(
                    (link) =>
                        isObject(link) &&
                        Object.keys(link).every(
                            (key) => key === "label" || key === "url"
                        ) &&
                        isNonEmptyString(link.label) &&
                        isValidUrl(link.url)
                )
            )
                ? null
                : "Los enlaces externos no son válidos.";

        default:
            return "Campo desconocido.";
    }
}

// Validar el objeto recibido
function validateActivity(
    data: unknown,
    partial: boolean
): ApiErrorDetail[] {
    const errors: ApiErrorDetail[] = [];

    if (!isObject(data)) {
        return [{
            field: "body",
            message: "Debes enviar un objeto JSON.",
        }];
    }

    const allowedFields: readonly string[] = activityFields;

    // Rechazar propiedades desconocidas
    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            errors.push({
                field,
                message: "Campo no permitido.",
            });
        }
    }

    // PATCH debe incluir algún campo editable
    if (partial && Object.keys(data).length === 0) {
        errors.push({
            field: "body",
            message: "Debes indicar algún campo para modificar.",
        });
    }

    // Comprobar los campos permitidos
    for (const field of activityFields) {
        if (!(field in data)) {
            if (!partial) {
                errors.push({
                    field,
                    message: "Campo obligatorio.",
                });
            }

            continue;
        }

        const message = validateField(field, data[field]);

        if (message) {
            errors.push({ field, message });
        }
    }

    return errors;
}

// Validación para POST
export function validateCreateActivity(
    data: unknown
): ApiErrorDetail[] {
    return validateActivity(data, false);
}

// Validación para PATCH
export function validateUpdateActivity(
    data: unknown
): ApiErrorDetail[] {
    return validateActivity(data, true);
}

// Contratos utilizados después de validar
export type ValidCreateActivity = CreateActivityInput;
export type ValidUpdateActivity = UpdateActivityInput;