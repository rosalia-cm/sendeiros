import express from "express";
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

export default app;