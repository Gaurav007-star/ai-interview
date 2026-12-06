import { ErrorRequestHandler } from "express";
import multer from "multer";

import { config } from "../config/config";

const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
  // Always log the full error server-side for our own visibility,
  // regardless of what we decide to send back to the client.
  console.error(err);

  // Mongoose: malformed ObjectId (e.g. a bad :id route param)
  if (err.name === "CastError") {
    res.status(400).json({
      success: false,
      message: "Invalid resource ID.",
    });
    return;
  }

  // Mongoose: schema validation failed
  if (err.name === "ValidationError" && err.errors) {
    const messages = Object.values(err.errors).map((e: any) => e.message);
    res.status(400).json({
      success: false,
      message: messages.join(" "),
    });
    return;
  }

  // MongoDB: duplicate key violation (unique index conflict)
  if (err.code === 11000) {
    res.status(409).json({
      success: false,
      message: "A record with this value already exists.",
    });
    return;
  }

  // Multer: upload validation (file type, file size, etc.)
  if (err instanceof multer.MulterError) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
    return;
  }

  const statusCode = err.status || err.statusCode || 500;
  const isKnownError = Boolean(err.status || err.statusCode);

  // If status code is 500 or higher (server error), never disclose internal details to user.
  // Client gets a generic message. For 4xx errors created intentionally (e.g. 400, 401, 404, 409),
  // return the safe user-facing message.
  const message =
    statusCode >= 500
      ? "Internal Server Error"
      : isKnownError && err.message
        ? err.message
        : "An error occurred while processing your request";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default globalErrorHandler;