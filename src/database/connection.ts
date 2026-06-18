import pg from "pg";
import { config } from "../config.js";

/**
 * Singleton — ensures only one database pool exists for the entire
 * application lifetime. Every consumer calls `DatabaseConnection.getInstance()`
 * instead of constructing their own pool.
 *
 * ── Pattern: Singleton ─────────────────────────────────────────────────
 * - Private constructor prevents external instantiation.
 * - Static `#instance` field stores the single pool reference.
 * - `getInstance()` creates the pool once and returns it thereafter.
 * ───────────────────────────────────────────────────────────────────────
 */
export class DatabaseConnection {
  /** The singleton pool instance. */
  static #instance: pg.Pool | null = null;

  /** Private constructor — use `getInstance()` instead. */
  private constructor() {
    /* no-op: static-only class */
  }

  // ── Public API ───────────────────────────────────────────────────────

  /** Returns the singleton pool (creates it on first call). */
  static getInstance(): pg.Pool {
    if (!DatabaseConnection.#instance) {
      DatabaseConnection.#instance = new pg.Pool({
        host: config.database.host,
        port: config.database.port,
        database: config.database.database,
        user: config.database.user,
        password: config.database.password,
        max: config.database.maxConnections,
        idleTimeoutMillis: config.database.idleTimeoutMillis,
        connectionTimeoutMillis: config.database.connectionTimeoutMillis,
      });

      // Log pool errors so they don't crash the process silently
      DatabaseConnection.#instance.on("error", (err) => {
        console.error("[DB] Unexpected pool error:", err.message);
      });

      console.log("[DB] Connection pool created");
    }

    return DatabaseConnection.#instance;
  }

  /** Convenience: run a parameterised query on the singleton pool. */
  static async query<T extends pg.QueryResultRow = any>(
    text: string,
    params?: unknown[],
  ): Promise<pg.QueryResult<T>> {
    const pool = DatabaseConnection.getInstance();
    return pool.query<T>(text, params);
  }

  /** Gracefully shut down the pool (call on app shutdown). */
  static async end(): Promise<void> {
    if (DatabaseConnection.#instance) {
      await DatabaseConnection.#instance.end();
      DatabaseConnection.#instance = null;
      console.log("[DB] Pool closed");
    }
  }
}
