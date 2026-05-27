import { NextRequest, NextResponse } from "next/server";
import { container } from "@/infrastructure/composition/container";
import { TaskController } from "./TaskController";

/**
 * Next.js Route Handler glue.
 *
 * The container is the only piece of infrastructure the interfaces layer
 * touches — and even that is just to obtain pre-wired use cases.
 */
const controller = new TaskController(
  container.useCases.createTask,
  container.useCases.listTasks,
  container.useCases.completeTask,
);

export async function listTasksHandler(): Promise<NextResponse> {
  const { status, body } = await controller.list();
  return NextResponse.json(body, { status });
}

export async function createTaskHandler(req: NextRequest): Promise<NextResponse> {
  let json: unknown = null;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const { status, body } = await controller.create(json);
  return NextResponse.json(body, { status });
}

export async function completeTaskHandler(id: string): Promise<NextResponse> {
  const { status, body } = await controller.complete(id);
  return NextResponse.json(body, { status });
}

export { controller as taskController };
