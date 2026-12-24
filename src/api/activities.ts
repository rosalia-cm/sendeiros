import { apiRequest } from "./client";

import type { Activity } from "../types/activity";

// Datos necesarios para crear una actividad
export type CreateActivityInput = Omit<Activity, "id">;

// Datos que se pueden modificar
export type UpdateActivityInput = Partial<CreateActivityInput>;

// Obtener todas las actividades
export function getActivities(): Promise<Activity[]> {
    return apiRequest<Activity[]>("/activities");
}

// Obtener una actividad por ID
export function getActivityById(
    id: number,
    signal?: AbortSignal
): Promise<Activity> {
    return apiRequest<Activity>(
        `/activities/${id}`,
        { signal }
    );
}

// Crear una actividad
export function createActivity(
    data: CreateActivityInput
): Promise<Activity> {
    return apiRequest<Activity>("/activities", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

// Modificar una actividad
export function updateActivity(
    id: number,
    data: UpdateActivityInput
): Promise<Activity> {
    return apiRequest<Activity>(`/activities/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
    });
}

// Eliminar una actividad
export function deleteActivity(
    id: number
): Promise<void> {
    return apiRequest<void>(`/activities/${id}`, {
        method: "DELETE",
    });
}