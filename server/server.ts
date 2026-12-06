import app from "./src/app";

// Vercel's Express integration looks for a default export in server.ts (or
// app.ts / index.ts) and runs the app as a single Vercel Function.
// Local development and long-running hosts use local.ts instead.
export default app;
