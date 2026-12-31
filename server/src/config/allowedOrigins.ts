export const allowedOrigins = [
  "http://localhost:5173",
  process.env["CORS_ORIGIN"] ?? "https://sendeiros.vercel.app",
];
