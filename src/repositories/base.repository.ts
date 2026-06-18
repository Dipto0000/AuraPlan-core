import type pg from "pg";
import { DatabaseConnection } from "../database/connection.js";

export abstract class BaseRepository<
  T extends { id: number },
  TCreate,
  TUpdate,
> {
  protected async executeQuery<R extends pg.QueryResultRow = T>(
    text: string,
    params?: unknown[],
  ) {
    return DatabaseConnection.query<R>(text, params);
  }

  abstract create(data: TCreate): Promise<T>;
  abstract findAll(page: number, limit: number): Promise<{ data: T[]; total: number }>;
  abstract findById(id: number): Promise<T | null>;
  abstract update(id: number, data: TUpdate): Promise<T | null>;
  abstract delete(id: number): Promise<T | null>;
}
