import express from "express";
import type { ErrorRequestHandler } from "express";
import cors from "cors";
import activityRoutes from "./routes/activityRoutes.js";

const app = express();

// Despliegue Vercel
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CORS_ORIGIN ?? "https://sendeiros.vercel.app",
    ],
  })
);

// Permitir recibir JSON
app.use(express.json());

// Endpoint de comprobación
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// Endpoints de actividades
app.use("/api/v1/activities", activityRoutes);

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