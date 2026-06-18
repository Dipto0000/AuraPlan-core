import { TodoStatus } from "../types/todo.js";
import type { Todo, CreateTodoDTO, PaginatedResult } from "../types/todo.js";

export class TodoFactory {
  static prepareCreateDTO(dto: CreateTodoDTO): CreateTodoDTO {
    return {
      title: dto.title.trim(),
      description: dto.description?.trim() ?? undefined,
    };
  }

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

  static nextValidStatuses(current: TodoStatus): TodoStatus[] {
    const transitions: Record<TodoStatus, TodoStatus[]> = {
      [TodoStatus.Pending]: [TodoStatus.InProgress],
      [TodoStatus.InProgress]: [TodoStatus.Completed, TodoStatus.Pending],
      [TodoStatus.Completed]: [TodoStatus.Pending],
    };
    return transitions[current] ?? [];
  }
}
