import pg from "pg";
import { config } from "../config.js";

export class DatabaseConnection {
  static #instance: pg.Pool | null = null;

  private constructor() {
  }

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

      DatabaseConnection.#instance.on("error", (err) => {
        console.error("[DB] Unexpected pool error:", err.message);
      });

      console.log("[DB] Connection pool created");
    }

    return DatabaseConnection.#instance;
  }

  static async query<T extends pg.QueryResultRow = any>(
    text: string,
    params?: unknown[],
  ): Promise<pg.QueryResult<T>> {
    const pool = DatabaseConnection.getInstance();
    return pool.query<T>(text, params);
  }

  static async end(): Promise<void> {
    if (DatabaseConnection.#instance) {
      await DatabaseConnection.#instance.end();
      DatabaseConnection.#instance = null;
      console.log("[DB] Pool closed");
    }
  }
}
