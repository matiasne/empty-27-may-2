import { Task } from "@/domain/entities/Task";
import { TaskRepository } from "@/domain/repositories/TaskRepository";
import { TaskId } from "@/domain/value-objects/TaskId";

/**
 * InMemoryTaskRepository — concrete implementation of the domain's
 * TaskRepository interface. Process-local; resets on server restart.
 *
 * Swap this for a Postgres/Prisma/Drizzle implementation later without
 * touching the domain or application layers.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly store = new Map<string, Task>();

  async findById(id: TaskId): Promise<Task | null> {
    return this.store.get(id.toString()) ?? null;
  }

  async findAll(): Promise<Task[]> {
    return Array.from(this.store.values());
  }

  async save(task: Task): Promise<void> {
    this.store.set(task.id.toString(), task);
  }

  async delete(id: TaskId): Promise<void> {
    this.store.delete(id.toString());
  }
}
