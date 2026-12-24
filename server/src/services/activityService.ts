import type {
    Activity,
    CreateActivityInput,
    UpdateActivityInput
} from "../types/activity.js";

import { mockActivities } from "../data/activities.js";

// Almacenamiento temporal en memoria. Array que contine nuestas actividades ficticias.
let activities: Activity[] = [...mockActivities];

// Obtener todas las actividades
export function getAllActivities(): Activity[] {
    return activities;
}

// Obtener una actividad por su identificador
export function getActivityById(
    id: number
): Activity | undefined {
    return activities.find((activity) => activity.id === id);
}

// Crear una actividad
export function createActivity(
    data: CreateActivityInput
): Activity {
    const nextId =
        activities.reduce(
            (maxId, activity) => Math.max(maxId, activity.id),
            0
        ) + 1;

    const newActivity: Activity = {
        id: nextId,
        ...data
    };

    activities.push(newActivity);

    return newActivity;
}

// Actualizar una actividad
export function updateActivity(
    id: number,
    data: UpdateActivityInput
): Activity | undefined {
    const activity = getActivityById(id);

    if (!activity) {
        return undefined;
    }

    Object.assign(activity, data);

    return activity;
}

// Eliminar una actividad
export function deleteActivity(id: number): boolean {
    const initialLength = activities.length;

    activities = activities.filter(
        (activity) => activity.id !== id
    );

    return activities.length < initialLength;
}