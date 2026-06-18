/**
 * Custom application error with an HTTP status code.
 *
 * Throw this (or pass to `next()`) from any layer to produce
 * a specific HTTP error response.
 */
export class AppError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}
