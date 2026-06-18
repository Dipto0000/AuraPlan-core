import type pg from "pg";
import { DatabaseConnection } from "../database/connection.js";

/**
 * Generic base repository that every domain repository extends.
 *
 * ── Pattern: Repository ────────────────────────────────────────────────
 * Abstracts the persistence layer behind a clean, domain-focused interface.
 * The rest of the application (services, routes) never writes raw SQL —
 * it talks to repository instances.
 *
 * T      = Entity type (plain object shape)       e.g. Todo
 * TCreate = DTO used when creating a new entity   e.g. CreateTodoDTO
 * TUpdate = DTO used when updating an entity      e.g. UpdateTodoDTO
 * ────────────────────────────────────────────────────────────────────────
 */
export abstract class BaseRepository<
  T extends { id: number },
  TCreate,
  TUpdate,
> {
  // ── CRUD helpers (used by concrete implementations) ──────────────────

  protected async executeQuery<R extends pg.QueryResultRow = T>(
    text: string,
    params?: unknown[],
  ) {
    return DatabaseConnection.query<R>(text, params);
  }

  // ── Abstract CRUD contract ───────────────────────────────────────────

  abstract create(data: TCreate): Promise<T>;
  abstract findAll(page: number, limit: number): Promise<{ data: T[]; total: number }>;
  abstract findById(id: number): Promise<T | null>;
  abstract update(id: number, data: TUpdate): Promise<T | null>;
  abstract delete(id: number): Promise<T | null>;
}
