import { Task } from "../entities/Task";
import { TaskId } from "../value-objects/TaskId";

/**
 * TaskRepository — abstraction describing WHAT persistence operations exist.
 * Implementations live in src/infrastructure/.
 */
export interface TaskRepository {
  findById(id: TaskId): Promise<Task | null>;
  findAll(): Promise<Task[]>;
  save(task: Task): Promise<void>;
  delete(id: TaskId): Promise<void>;
}
