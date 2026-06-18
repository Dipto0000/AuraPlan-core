import dotenv from "dotenv";

dotenv.config();

export const config = {
  server: {
    port: Number(process.env.PORT) || 3_000,
    nodeEnv: process.env.NODE_ENV ?? "development",
  },
  database: {
    host: process.env.PGHOST ?? "localhost",
    port: Number(process.env.PGPORT) || 5_432,
    database: process.env.PGDATABASE ?? "auraplan",
    user: process.env.PGUSER ?? "postgres",
    password: process.env.PGPASSWORD ?? "",
    maxConnections: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  },
} as const;
