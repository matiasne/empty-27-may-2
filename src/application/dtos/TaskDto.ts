/**
 * TaskDto — the data contract returned by use cases.
 * Never expose raw domain entities outside the application layer.
 */
export interface TaskDto {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO 8601
}

export interface CreateTaskDto {
  title: string;
}

export interface UpdateTaskDto {
  id: string;
  title?: string;
  completed?: boolean;
}
