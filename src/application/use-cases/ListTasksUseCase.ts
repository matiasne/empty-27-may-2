import { TaskRepository } from "@/domain/repositories/TaskRepository";
import { TaskPriorityService } from "@/domain/services/TaskPriorityService";
import { TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * ListTasksUseCase — returns all tasks sorted by priority.
 */
export class ListTasksUseCase {
  constructor(
    private readonly tasks: TaskRepository,
    private readonly priority: TaskPriorityService = new TaskPriorityService(),
  ) {}

  async execute(): Promise<TaskDto[]> {
    const all = await this.tasks.findAll();
    const sorted = this.priority.sortByPriority(all);
    return TaskMapper.toDtoList(sorted);
  }
}
