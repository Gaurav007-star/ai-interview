import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

import { config } from "./config/config";
import connectDB from "./config/db";
import globalErrorHandler from "./middleware/globalErrorHandler";
import { generalLimiter } from "./middleware/rateLimiter";
import userRouter from "./modules/user/user.route";
import interviewRouter from "./modules/interview/interview.route";
import resumeRouter from "./modules/resume/resume.route";
import transcriptionRouter from "./modules/transcription/transcription.route";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

const allowedOrigins = config.corsOrigin
  ? config.corsOrigin.split(",").map((url) => url.trim())
  : [];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (config.env === "development") return callback(null, true);

      const isAllowed =
        allowedOrigins.includes("*") ||
        allowedOrigins.includes(origin) ||
        /\.vercel\.app$/.test(origin);

      if (isAllowed) {
        return callback(null, true);
      }

      return callback(new Error("CORS blocked for this origin"));
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "100kb" }));

app.use(generalLimiter);

// Routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "AI Interview System API",
    version: "1.0.0",
    docs: "/health",
  });
});

app.get("/health", (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus =
    dbState === 1
      ? "connected"
      : dbState === 2
        ? "connecting"
        : dbState === 3
          ? "disconnecting"
          : "disconnected";

  const isHealthy = dbState === 1;

  res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    status: isHealthy ? "ok" : "degraded",
    db: dbStatus,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// On Vercel the app is imported (not started), so ensure the database is
// connected before any request that needs it. On a long-running server this
// is a cheap no-op after the initial startup connection.
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

app.use("/api/users", userRouter);
app.use("/api/interviews", interviewRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/transcription", transcriptionRouter);

// Global error handler
app.use(globalErrorHandler);

export default app;