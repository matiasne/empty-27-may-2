import { TaskId } from "../value-objects/TaskId";

/**
 * Task — an Entity with identity and lifecycle.
 * Protects its own invariants inside the constructor and methods.
 */
export class Task {
  private readonly _id: TaskId;
  private _title: string;
  private _completed: boolean;
  private readonly _createdAt: Date;

  constructor(params: { id: TaskId; title: string; completed?: boolean; createdAt?: Date }) {
    Task.assertValidTitle(params.title);

    this._id = params.id;
    this._title = params.title.trim();
    this._completed = params.completed ?? false;
    this._createdAt = params.createdAt ?? new Date();
  }

  get id(): TaskId {
    return this._id;
  }

  get title(): string {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  rename(newTitle: string): void {
    Task.assertValidTitle(newTitle);
    this._title = newTitle.trim();
  }

  markComplete(): void {
    if (this._completed) {
      throw new Error("Task is already completed");
    }
    this._completed = true;
  }

  markIncomplete(): void {
    this._completed = false;
  }

  private static assertValidTitle(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error("Task title cannot be empty");
    }
    if (title.length > 200) {
      throw new Error("Task title cannot exceed 200 characters");
    }
  }
}
