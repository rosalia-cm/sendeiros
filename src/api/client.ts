// URL base de la API según el entorno
// En local: Si no definimos VITE_API_URL, utilizamos /api/v1
// En producción: Vercel proporciona VITE_API_URL
const API_BASE_URL = import.meta.env.VITE_API_URL ?? "/api/v1";

// Error personalizado para respuestas HTTP incorrectas
export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);

        this.name = "ApiError";
        this.status = status;
    }
}

// Función genérica para realizar peticiones HTTP
export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,

            headers: {
                ...(options.body ? { "Content-Type": "application/json" } : {}),
                ...options.headers,
            },
        }
    );

    // Gestionar errores HTTP
    if (!response.ok) {
        let message = `Error HTTP ${response.status}`;

        try {
            const errorData: unknown = await response.json();

            if (
                typeof errorData === "object" &&
                errorData !== null &&
                "message" in errorData &&
                typeof errorData.message === "string"
            ) {
                message = errorData.message;
            }
        } catch {
            // Mantener el mensaje HTTP genérico
        }

        throw new ApiError(response.status, message);
    }

    // DELETE puede devolver 204 sin contenido
    if (response.status === 204) {
        return undefined as T;
    }

    return (await response.json()) as T;
}