import { config } from "./src/config/config";
import app from "./src/app";
import connectDB from "./src/config/db";
import mongoose from "mongoose";

const startServer = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.error("Failed to connect to database", error);
    process.exit(1);
  }

  const port = config.port;

  const server = app.listen(port, () => {
    console.log(`Listening on port ${port}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`${signal} received. Shutting down gracefully...`);

    server.close(async () => {
      console.log("HTTP server closed.");

      try {
        await mongoose.connection.close();
        console.log("MongoDB connection closed.");
        process.exit(0);
      } catch (error) {
        console.error("Error during shutdown:", error);
        process.exit(1);
      }
    });

    // Safety net: if something hangs (a stuck request, a lingering
    // handle) and close() never fires, don't let the process hang
    // forever — force exit after a grace period.
    setTimeout(() => {
      console.error("Forced shutdown after timeout.");
      process.exit(1);
    }, 10_000).unref();
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));

  process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Promise Rejection:", reason);
  });

  process.on("uncaughtException", (error) => {
    console.error("Uncaught Exception:", error);
    process.exit(1);
  });
};

startServer();
