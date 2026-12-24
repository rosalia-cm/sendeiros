import type { Request, Response } from "express";

import {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity,
} from "../services/activityService.js";

import type {
    CreateActivityInput,
    UpdateActivityInput,
} from "../types/activity.js";

import {
    validateCreateActivity,
    validateUpdateActivity,
} from "../validators/activityValidation.js";


// Obtener todas las actividades
export function getActivities(
    _req: Request,
    res: Response
): void {
    const activities = getAllActivities();

    res.status(200).json(activities);
}

// Obtener una actividad por ID
export function getActivity(
    req: Request,
    res: Response
): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Identificador de actividad no válido",
        });
        return;
    }

    const activity = getActivityById(id);

    if (!activity) {
        res.status(404).json({
            message: "Actividad no encontrada",
        });
        return;
    }

    res.status(200).json(activity);
}

// Crear una actividad
export function addActivity(
    req: Request,
    res: Response
): void {
    const errors = validateCreateActivity(req.body);

    if (errors.length > 0) {
        res.status(400).json({
            message: "Datos de actividad no válidos",
            errors,
        });

        return;
    }

    const data = req.body as CreateActivityInput;

    const activity = createActivity(data);

    res.status(201).json(activity);
}

// Actualizar una actividad
export function editActivity(
    req: Request,
    res: Response
): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Identificador de actividad no válido",
        });

        return;
    }

    const errors = validateUpdateActivity(req.body);

    if (errors.length > 0) {
        res.status(400).json({
            message: "Datos de actividad no válidos",
            errors,
        });

        return;
    }

    const data = req.body as UpdateActivityInput;

    const activity = updateActivity(id, data);

    if (!activity) {
        res.status(404).json({
            message: "Actividad no encontrada",
        });

        return;
    }

    res.status(200).json(activity);
}

// Eliminar una actividad
export function removeActivity(
    req: Request,
    res: Response
): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Identificador de actividad no válido",
        });
        return;
    }

    const deleted = deleteActivity(id);

    if (!deleted) {
        res.status(404).json({
            message: "Actividad no encontrada",
        });
        return;
    }

    res.status(204).send();
}