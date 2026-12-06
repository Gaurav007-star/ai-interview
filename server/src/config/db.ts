import mongoose from "mongoose";
import { config } from "./config";

// Cache the connection promise so serverless invocations reuse the same
// connection instead of opening a new one on every request.
let connectionPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<typeof mongoose> => {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(config.databaseUrl as string, {
        dbName: "ai-interview-system",
        serverSelectionTimeoutMS: 10_000,
      })
      .then((instance) => {
        console.log("MongoDB connection successful");
        return instance;
      })
      .catch((error) => {
        // Allow the next invocation to retry after a failed cold start.
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

export default connectDB;
