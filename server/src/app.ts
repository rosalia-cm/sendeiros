import express from "express";
import type { ErrorRequestHandler } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import adminUserRoutes from "./routes/adminUserRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import { allowedOrigins } from "./config/allowedOrigins.js";

const app = express();

if (process.env["VERCEL"] === "1") {
  app.set("trust proxy", 1);
}

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  })
);

app.use(cookieParser());
app.use(express.json());

// Endpoint de comprobación
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// Endpoints de actividades
app.use("/api/v1/activities", activityRoutes);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin/users", adminUserRoutes);

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const isMalformedJson =
    typeof error === "object" &&
    error !== null &&
    "type" in error &&
    error.type === "entity.parse.failed";
  const errorCode =
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
      ? error.code
      : error instanceof Error
        ? error.name
        : "UnknownError";

  console.error("API request failed", { code: errorCode });
  res.status(isMalformedJson ? 400 : 500).json({
    message: isMalformedJson
      ? "Datos JSON no válidos"
      : "Error interno del servidor",
  });
};

app.use(errorHandler);

export default app;