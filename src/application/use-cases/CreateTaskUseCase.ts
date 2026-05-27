import { Task } from "@/domain/entities/Task";
import { TaskRepository } from "@/domain/repositories/TaskRepository";
import { TaskId } from "@/domain/value-objects/TaskId";
import { CreateTaskDto, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * CreateTaskUseCase — orchestrates creating a new task.
 * Receives its repository dependency via constructor (DI).
 */
export class CreateTaskUseCase {
  constructor(private readonly tasks: TaskRepository) {}

  async execute(dto: CreateTaskDto): Promise<TaskDto> {
    const task = new Task({
      id: TaskId.generate(),
      title: dto.title,
    });

    await this.tasks.save(task);
    return TaskMapper.toDto(task);
  }
}
