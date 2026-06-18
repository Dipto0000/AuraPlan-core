import { DatabaseConnection } from "./connection.js";
import { SQL } from "./queries.js";

/**
 * Runs all pending schema migrations.
 *
 * Rather than a sophisticated migration framework we use a simple
 * `CREATE TABLE IF NOT EXISTS` approach — fine for a learning project.
 * Each migration is idempotent and safe to run multiple times.
 */
export async function runMigrations(): Promise<void> {
  console.log("[DB] Running migrations…");

  try {
    await DatabaseConnection.query(SQL.CREATE_TODOS_TABLE);
    console.log('[DB] ✓ "todos" table ready');
  } catch (err) {
    console.error("[DB] Migration failed:", err);
    throw err;
  }
}

// ── CLI usage ──────────────────────────────────────────────────────────
// npm run migrate
const isMainModule = process.argv[1]?.endsWith("migrations.ts");
if (isMainModule) {
  runMigrations()
    .then(() => {
      console.log("[DB] Migrations complete");
      process.exit(0);
    })
    .catch(() => process.exit(1));
}
