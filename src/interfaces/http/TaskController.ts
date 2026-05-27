import { CompleteTaskUseCase } from "@/application/use-cases/CompleteTaskUseCase";
import { CreateTaskUseCase } from "@/application/use-cases/CreateTaskUseCase";
import { ListTasksUseCase } from "@/application/use-cases/ListTasksUseCase";
import { TaskDto } from "@/application/dtos/TaskDto";

/**
 * TaskController — thin HTTP adapter.
 * Validates input shape, invokes the use case, and returns plain DTOs.
 * No business logic, no DB calls.
 */
export class TaskController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly listTasks: ListTasksUseCase,
    private readonly completeTask: CompleteTaskUseCase,
  ) {}

  async list(): Promise<{ status: number; body: { tasks: TaskDto[] } }> {
    const tasks = await this.listTasks.execute();
    return { status: 200, body: { tasks } };
  }

  async create(
    raw: unknown,
  ): Promise<{ status: number; body: { task?: TaskDto; error?: string } }> {
    const parsed = this.parseCreateBody(raw);
    if (!parsed.ok) {
      return { status: 400, body: { error: parsed.error } };
    }

    try {
      const task = await this.createTask.execute({ title: parsed.value.title });
      return { status: 201, body: { task } };
    } catch (err) {
      return { status: 400, body: { error: this.errorMessage(err) } };
    }
  }

  async complete(
    id: string,
  ): Promise<{ status: number; body: { task?: TaskDto; error?: string } }> {
    if (!id) {
      return { status: 400, body: { error: "Missing task id" } };
    }
    try {
      const task = await this.completeTask.execute({ id });
      return { status: 200, body: { task } };
    } catch (err) {
      const message = this.errorMessage(err);
      const status = message.includes("not found") ? 404 : 400;
      return { status, body: { error: message } };
    }
  }

  // ---- input validation (shape only, never business rules) ----

  private parseCreateBody(
    raw: unknown,
  ): { ok: true; value: { title: string } } | { ok: false; error: string } {
    if (typeof raw !== "object" || raw === null) {
      return { ok: false, error: "Request body must be a JSON object" };
    }
    const obj = raw as Record<string, unknown>;
    if (typeof obj.title !== "string") {
      return { ok: false, error: "Field 'title' must be a string" };
    }
    return { ok: true, value: { title: obj.title } };
  }

  private errorMessage(err: unknown): string {
    return err instanceof Error ? err.message : "Unknown error";
  }
}
