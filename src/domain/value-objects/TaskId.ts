/**
 * TaskId — immutable Value Object identifying a Task.
 * Equality is by value. Validation lives inside the constructor.
 */
export class TaskId {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("TaskId cannot be empty");
    }
    this.value = value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskId): boolean {
    return this.value === other.value;
  }

  static generate(): TaskId {
    // Domain-only randomness — no third-party deps allowed in domain.
    const random = Math.random().toString(36).slice(2, 10);
    const time = Date.now().toString(36);
    return new TaskId(`task_${time}_${random}`);
  }
}
