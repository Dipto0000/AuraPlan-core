import { TodoRepository } from "../repositories/todo.repository.js";
import { TodoFactory } from "../factories/todo.factory.js";
import { AppError } from "../errors.js";
import type { CreateTodoDTO, UpdateTodoDTO, Todo, PaginatedResult } from "../types/todo.js";

/**
 * Business-logic layer for the Todo domain.
 *
 * Sits between the HTTP routes (presentation) and the repository
 * (persistence). Keeps routes thin and testable — all decisions,
 * validations, and orchestrations happen here.
 */
export class TodoService {
  constructor(private readonly repository: TodoRepository) {
    /* injection-ready: could swap repository implementations here */
  }

  async create(dto: CreateTodoDTO): Promise<Todo> {
    const sanitised = this.#validateAndSanitise(dto);
    return this.repository.create(sanitised);
  }

  async findAll(page: number, limit: number): Promise<PaginatedResult<Todo>> {
    const safePage = Math.max(1, page);
    const safeLimit = Math.min(Math.max(1, limit), 100);

    const { data, total } = await this.repository.findAll(safePage, safeLimit);
    return TodoFactory.toPaginatedResponse(data, total, safePage, safeLimit);
  }

  async findById(id: number): Promise<Todo> {
    const todo = await this.repository.findById(id);
    if (!todo) {
      throw new AppError(404, "Todo not found");
    }
    return todo;
  }

  async update(id: number, dto: UpdateTodoDTO): Promise<Todo> {
    if (Object.keys(dto).length === 0) {
      throw new AppError(400, "At least one field must be provided for update");
    }

    const todo = await this.repository.update(id, dto);
    if (!todo) {
      throw new AppError(404, "Todo not found");
    }
    return todo;
  }

  async delete(id: number): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new AppError(404, "Todo not found");
    }
  }

  // ── Private helpers ──────────────────────────────────────────────────

  #validateAndSanitise(dto: CreateTodoDTO): CreateTodoDTO {
    const title = dto.title?.trim();
    if (!title || title.length < 1) {
      throw new AppError(400, "Title is required and must not be empty");
    }
    if (title.length > 255) {
      throw new AppError(400, "Title must be at most 255 characters");
    }

    return TodoFactory.prepareCreateDTO({ title, description: dto.description });
  }
}
