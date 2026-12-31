import { Router } from "express";
import {
  listManagedUsers,
  updateManagedUserController,
} from "../controllers/adminUserController.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireCsrf } from "../middleware/requireCsrf.js";
import { validateOrigin } from "../middleware/validateOrigin.js";

const router = Router();

router.get("/", authenticate, requireAdmin, listManagedUsers);
router.patch(
  "/:id",
  validateOrigin,
  authenticate,
  requireAdmin,
  requireCsrf,
  updateManagedUserController,
);

export default router;
