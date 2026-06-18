import { TodoStatus } from "../types/todo.js";
import type { Todo, CreateTodoDTO, PaginatedResult } from "../types/todo.js";

/**
 * Creates domain objects related to the `Todo` entity.
 *
 * ── Pattern: Factory ───────────────────────────────────────────────────
 * Centralises object creation so that callers (services, routes) never
 * manually construct complex objects. This keeps construction logic in
 * one place and makes it easy to change (e.g. add validation, default
 * values, or derived fields) without hunting through the codebase.
 * ───────────────────────────────────────────────────────────────────────
 */
export class TodoFactory {
  /**
   * Build a `CreateTodoDTO` ready for the repository, with any
   * sanitisation (trimming) applied consistently.
   */
  static prepareCreateDTO(dto: CreateTodoDTO): CreateTodoDTO {
    return {
      title: dto.title.trim(),
      description: dto.description?.trim() ?? undefined,
    };
  }

  /**
   * Wrap an array of todos into a paginated API response.
   */
  static toPaginatedResponse(
    data: Todo[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedResult<Todo> {
    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Compute the next valid statuses for a given current status.
   * Helps the client understand what transitions are allowed.
   */
  static nextValidStatuses(current: TodoStatus): TodoStatus[] {
    const transitions: Record<TodoStatus, TodoStatus[]> = {
      [TodoStatus.Pending]: [TodoStatus.InProgress],
      [TodoStatus.InProgress]: [TodoStatus.Completed, TodoStatus.Pending],
      [TodoStatus.Completed]: [TodoStatus.Pending],
    };
    return transitions[current] ?? [];
  }
}
