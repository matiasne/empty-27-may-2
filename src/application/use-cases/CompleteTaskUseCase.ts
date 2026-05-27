import { TaskNotFoundError } from "@/domain/errors/DomainError";
import { TaskRepository } from "@/domain/repositories/TaskRepository";
import { TaskId } from "@/domain/value-objects/TaskId";
import { TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

export interface CompleteTaskInput {
  id: string;
}

/**
 * CompleteTaskUseCase — marks a task as completed.
 */
export class CompleteTaskUseCase {
  constructor(private readonly tasks: TaskRepository) {}

  async execute(dto: CompleteTaskInput): Promise<TaskDto> {
    const id = new TaskId(dto.id);
    const task = await this.tasks.findById(id);
    if (!task) {
      throw new TaskNotFoundError(dto.id);
    }

    task.markComplete();
    await this.tasks.save(task);
    return TaskMapper.toDto(task);
  }
}
