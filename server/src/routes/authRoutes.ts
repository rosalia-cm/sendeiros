import { Router } from "express";
import {
  getCurrentUser,
  login,
  logout,
  register,
  validateLoginRequest,
} from "../controllers/authController.js";
import { authenticate } from "../middleware/authenticate.js";
import { loginRateLimit } from "../middleware/loginRateLimit.js";
import { requireCsrf } from "../middleware/requireCsrf.js";
import { validateOrigin } from "../middleware/validateOrigin.js";

const router = Router();

router.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

router.post("/register", validateOrigin, register);
router.post(
  "/login",
  validateOrigin,
  validateLoginRequest,
  loginRateLimit,
  login,
);
router.get("/me", authenticate, getCurrentUser);
router.post(
  "/logout",
  validateOrigin,
  authenticate,
  requireCsrf,
  logout,
);

export default router;
