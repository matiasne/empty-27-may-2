/**
 * Base class for all domain errors. Allows interfaces to map them
 * to appropriate HTTP status codes without leaking infra concerns.
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DomainError";
  }
}

export class TaskNotFoundError extends DomainError {
  constructor(taskId: string) {
    super(`Task with id "${taskId}" was not found`);
    this.name = "TaskNotFoundError";
  }
}
