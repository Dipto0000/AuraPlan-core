import { BaseRepository } from "./base.repository.js";
import { SQL } from "../database/queries.js";
import type { Todo, CreateTodoDTO, UpdateTodoDTO } from "../types/todo.js";

/**
 * Repository for `todos` — the only concrete repository in this project.
 *
 * Inherits the abstract CRUD contract from BaseRepository and implements
 * every method with parameterised SQL queries against the singleton pool.
 */
export class TodoRepository extends BaseRepository<Todo, CreateTodoDTO, UpdateTodoDTO> {
  async create(data: CreateTodoDTO): Promise<Todo> {
    const result = await this.executeQuery<Todo>(SQL.INSERT_TODO, [
      data.title,
      data.description ?? null,
    ]);
    return result.rows[0];
  }

  async findAll(
    page: number,
    limit: number,
  ): Promise<{ data: Todo[]; total: number }> {
    const offset = (page - 1) * limit;

    const [dataResult, countResult] = await Promise.all([
      this.executeQuery<Todo>(SQL.FIND_ALL_TODOS, [limit, offset]),
      this.executeQuery<{ total: number }>(SQL.COUNT_TODOS),
    ]);

    return {
      data: dataResult.rows,
      total: countResult.rows[0].total,
    };
  }

  async findById(id: number): Promise<Todo | null> {
    const result = await this.executeQuery<Todo>(SQL.FIND_TODO_BY_ID, [id]);
    return result.rows[0] ?? null;
  }

  async update(id: number, data: UpdateTodoDTO): Promise<Todo | null> {
    const result = await this.executeQuery<Todo>(SQL.UPDATE_TODO, [
      data.title ?? null,
      data.description ?? null,
      data.status ?? null,
      id,
    ]);
    return result.rows[0] ?? null;
  }

  async delete(id: number): Promise<Todo | null> {
    const result = await this.executeQuery<Todo>(SQL.DELETE_TODO, [id]);
    return result.rows[0] ?? null;
  }
}
