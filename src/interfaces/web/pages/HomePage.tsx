import { container } from "@/infrastructure/composition/container";
import { TaskList } from "../components/TaskList";

/**
 * HomePage — server-rendered landing page.
 *
 * Calls the ListTasks use case via the composition root and renders
 * the resulting DTOs. No business logic lives here.
 */
export async function HomePage() {
  const tasks = await container.useCases.listTasks.execute();

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          boiler plate test 4
        </h1>
        <p className="mt-2 text-slate-600">
          Next.js + TypeScript + Tailwind, organized with Clean Architecture.
        </p>
      </header>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-800">Tasks</h2>
        <TaskList tasks={tasks} />
      </section>

      <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
        <p>
          API:{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">GET /api/tasks</code>{" "}
          ·{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">POST /api/tasks</code>{" "}
          ·{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">
            POST /api/tasks/[id]/complete
          </code>
        </p>
      </footer>
    </main>
  );
}
