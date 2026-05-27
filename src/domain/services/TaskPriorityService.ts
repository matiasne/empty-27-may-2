import { Task } from "../entities/Task";

/**
 * TaskPriorityService — Domain Service.
 * Holds logic that doesn't naturally belong to a single entity.
 */
export class TaskPriorityService {
  /**
   * Sort tasks: incomplete first (oldest first), then completed (newest first).
   */
  sortByPriority(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (!a.completed) {
        return a.createdAt.getTime() - b.createdAt.getTime();
      }
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  }
}
