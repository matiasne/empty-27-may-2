import { CompleteTaskUseCase } from "@/application/use-cases/CompleteTaskUseCase";
import { CreateTaskUseCase } from "@/application/use-cases/CreateTaskUseCase";
import { ListTasksUseCase } from "@/application/use-cases/ListTasksUseCase";
import { TaskRepository } from "@/domain/repositories/TaskRepository";
import { InMemoryTaskRepository } from "../repositories/InMemoryTaskRepository";

/**
 * Composition Root.
 *
 * Wires concrete infrastructure implementations to the abstractions
 * declared in domain/application. This is the ONLY place where
 * concrete classes from infrastructure are instantiated.
 *
 * The interfaces layer imports `container` to obtain ready-to-use
 * use cases — it never sees the concrete repository type.
 */

// Process-singleton repository (in-memory store survives across requests
// during a single `next dev` / `next start` lifetime).
const taskRepository: TaskRepository = new InMemoryTaskRepository();

export const container = {
  useCases: {
    createTask: new CreateTaskUseCase(taskRepository),
    listTasks: new ListTasksUseCase(taskRepository),
    completeTask: new CompleteTaskUseCase(taskRepository),
  },
} as const;

export type Container = typeof container;
