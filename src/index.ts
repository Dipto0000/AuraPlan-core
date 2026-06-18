import express from "express";
import { config } from "./config.js";
import { DatabaseConnection, runMigrations } from "./database/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import apiRoutes from "./routes/index.js";

async function main(): Promise<void> {
  try {
    DatabaseConnection.getInstance();
    await runMigrations();
  } catch (err) {
    console.error("[APP] Database setup failed — starting without DB");
    console.error(err);
  }

  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", app: "AuraPlan Core", timestamp: new Date().toISOString() });
  });

  app.use("/api", apiRoutes);

  app.use(errorHandler);

  const { port, nodeEnv } = config.server;

  app.listen(port, () => {
    console.log(`\n  AuraPlan Core v1.0.0`);
    console.log(`  Listening on http://localhost:${port}`);
    console.log(`  Environment: ${nodeEnv}\n`);
  });

  const shutdown = async (signal: string) => {
    console.log(`\n[APP] Received ${signal} — shutting down gracefully`);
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
