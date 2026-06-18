import express from "express";
import { config } from "./config.js";
import { DatabaseConnection, runMigrations } from "./database/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import apiRoutes from "./routes/index.js";

async function main(): Promise<void> {
  // ── Database ───────────────────────────────────────────────────────────
  // Verify the connection and run pending schema migrations on startup.
  try {
    DatabaseConnection.getInstance();
    await runMigrations();
  } catch (err) {
    console.error("[APP] Database setup failed — starting without DB");
    console.error(err);
  }

  // ── Express ────────────────────────────────────────────────────────────
  const app = express();

  // Body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check (no DB required)
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", app: "AuraPlan Core", timestamp: new Date().toISOString() });
  });

  // API routes
  app.use("/api", apiRoutes);

  // Global error handler (must be registered last)
  app.use(errorHandler);

  // ── Start ──────────────────────────────────────────────────────────────
  const { port, nodeEnv } = config.server;

  app.listen(port, () => {
    console.log(`\n  ✨ AuraPlan Core v1.0.0`);
    console.log(`  ⚡ Listening on http://localhost:${port}`);
    console.log(`  🌱 Environment: ${nodeEnv}\n`);
  });

  // ── Graceful shutdown ──────────────────────────────────────────────────
  const shutdown = async (signal: string) => {
    console.log(`\n[APP] Received ${signal} — shutting down gracefully…`);
    await DatabaseConnection.end();
    process.exit(0);
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((err) => {
  console.error("[APP] Fatal startup error:", err);
  process.exit(1);
});
