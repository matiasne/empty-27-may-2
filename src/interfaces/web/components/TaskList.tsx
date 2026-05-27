import type { TaskDto } from "@/application/dtos/TaskDto";

interface TaskListProps {
  tasks: TaskDto[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-slate-500">
        No tasks yet — create one via{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-sm">
          POST /api/tasks
        </code>
        .
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-col">
            <span
              className={
                task.completed
                  ? "text-slate-400 line-through"
                  : "font-medium text-slate-900"
              }
            >
              {task.title}
            </span>
            <span className="text-xs text-slate-400">
              {new Date(task.createdAt).toLocaleString()}
            </span>
          </div>
          <span
            className={
              task.completed
                ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700"
                : "rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            }
          >
            {task.completed ? "Done" : "Open"}
          </span>
        </li>
      ))}
    </ul>
  );
}
