import { Task } from "@/domain/entities/Task";
import { TaskDto } from "../dtos/TaskDto";

/**
 * TaskMapper — translates Task entities into DTOs at the application boundary.
 */
export class TaskMapper {
  static toDto(task: Task): TaskDto {
    return {
      id: task.id.toString(),
      title: task.title,
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
    };
  }

  static toDtoList(tasks: Task[]): TaskDto[] {
    return tasks.map((t) => TaskMapper.toDto(t));
  }
}
