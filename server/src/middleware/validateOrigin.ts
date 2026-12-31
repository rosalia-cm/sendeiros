import type { RequestHandler } from "express";
import { allowedOrigins } from "../config/allowedOrigins.js";

export const validateOrigin: RequestHandler = (req, res, next) => {
  const origin = req.get("origin");

  if (origin !== undefined && !allowedOrigins.includes(origin)) {
    res.status(403).json({
      message: "Origen no permitido.",
    });
    return;
  }

  next();
};
