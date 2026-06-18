import { DatabaseConnection } from "./connection.js";
import { SQL } from "./queries.js";

export async function runMigrations(): Promise<void> {
  console.log("[DB] Running migrations");

  try {
    await DatabaseConnection.query(SQL.CREATE_TODOS_TABLE);
    console.log('[DB] "todos" table ready');
  } catch (err) {
    console.error("[DB] Migration failed:", err);
    throw err;
  }
}

const isMainModule = process.argv[1]?.endsWith("migrations.ts");
if (isMainModule) {
  runMigrations()
    .then(() => {
      console.log("[DB] Migrations complete");
      process.exit(0);
    })
    .catch(() => process.exit(1));
}
