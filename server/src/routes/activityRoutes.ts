import { Router } from "express";

import {
    getActivities,
    getActivity,
    addActivity,
    editActivity,
    removeActivity,
} from "../controllers/activityController.js";

const router = Router();

// Obtener todas las actividades
router.get("/", getActivities);

// Obtener una actividad por ID
router.get("/:id", getActivity);

// Crear una actividad
router.post("/", addActivity);

// Modificar una actividad
router.patch("/:id", editActivity);

// Eliminar una actividad
router.delete("/:id", removeActivity);

export default router;