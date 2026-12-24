import express from "express";
import activityRoutes from "./routes/activityRoutes.js";

const app = express();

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