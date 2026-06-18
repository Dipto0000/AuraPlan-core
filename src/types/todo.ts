export enum TodoStatus {
  Pending = "pending",
  InProgress = "in_progress",
  Completed = "completed",
}

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  created_at: Date;
  updated_at: Date;
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string | null;
  status?: TodoStatus;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
