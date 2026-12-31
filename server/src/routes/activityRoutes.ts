import { Router } from "express";

import {
    getActivities,
    getActivity,
    addActivity,
    editActivity,
    removeActivity,
} from "../controllers/activityController.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireCsrf } from "../middleware/requireCsrf.js";
import { validateOrigin } from "../middleware/validateOrigin.js";

const router = Router();

// Obtener todas las actividades
router.get("/", getActivities);

// Obtener una actividad por ID
router.get("/:id", getActivity);

router.post("/", validateOrigin, authenticate, requireAdmin, requireCsrf, addActivity);
router.patch("/:id", validateOrigin, authenticate, requireAdmin, requireCsrf, editActivity);
router.delete("/:id", validateOrigin, authenticate, requireAdmin, requireCsrf, removeActivity);

export default router;