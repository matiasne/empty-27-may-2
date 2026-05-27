import { NextRequest } from "next/server";
import { createTaskHandler, listTasksHandler } from "@/interfaces/http/handlers";

export async function GET() {
  return listTasksHandler();
}

export async function POST(req: NextRequest) {
  return createTaskHandler(req);
}
