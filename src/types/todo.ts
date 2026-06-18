/** Possible states for a todo item. */
export enum TodoStatus {
  Pending = "pending",
  InProgress = "in_progress",
  Completed = "completed",
}

/** Core todo entity — maps directly to the database row. */
export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  created_at: Date;
  updated_at: Date;
}

/** Payload required when creating a new todo. */
export interface CreateTodoDTO {
  title: string;
  description?: string;
}

/** Fields that can be updated on an existing todo. */
export interface UpdateTodoDTO {
  title?: string;
  description?: string | null;
  status?: TodoStatus;
}

/** Paginated list response wrapper. */
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
