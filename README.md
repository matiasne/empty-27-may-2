# boiler plate test 4

A production-ready boilerplate built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, organized strictly along **Clean Architecture** boundaries.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. (optional) configure environment
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start Next.js in development mode             |
| `npm run build`        | Production build                              |
| `npm run start`        | Start the production server                   |
| `npm run lint`         | Run ESLint (incl. layer-boundary rules)       |
| `npm run typecheck`    | Run the TypeScript compiler in `--noEmit` mode |
| `npm run format`       | Format the codebase with Prettier             |
| `npm run format:check` | Verify formatting in CI                       |

### Try the API

```bash
# List tasks
curl http://localhost:3000/api/tasks

# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'

# Complete a task
curl -X POST http://localhost:3000/api/tasks/<TASK_ID>/complete
```

> The default repository is in-memory and resets every time the server restarts.

---

## Clean Architecture layout

All source code lives under `src/`, split into four layers. **Dependencies only point inward.**

```
interfaces  ──►  application  ──►  domain
                                     ▲
infrastructure ─────────────────────┘   (implements domain/application interfaces)
```

### `src/domain/` — the heart

Pure business rules. **Zero third-party imports.** No HTTP, no DB, no env vars.

- `entities/Task.ts` — Entity that protects its own invariants
- `value-objects/TaskId.ts` — Immutable Value Object
- `repositories/TaskRepository.ts` — Repository **interface** (the WHAT)
- `services/TaskPriorityService.ts` — Domain Service for multi-entity logic
- `errors/DomainError.ts` — Typed domain exceptions

### `src/application/` — the orchestration

Use cases that compose domain objects to fulfill a single user goal.

- `dtos/TaskDto.ts` — Input/output contracts for use cases
- `mappers/TaskMapper.ts` — Domain ↔ DTO translation
- `use-cases/CreateTaskUseCase.ts` — `execute(dto)` API
- `use-cases/ListTasksUseCase.ts`
- `use-cases/CompleteTaskUseCase.ts`

Use cases receive their dependencies (repositories, services) via the constructor.

### `src/infrastructure/` — the I/O

Concrete implementations of interfaces declared above. The only layer allowed to touch databases, HTTP clients, `process.env`, etc.

- `repositories/InMemoryTaskRepository.ts` — implements `TaskRepository`
- `composition/container.ts` — **Composition Root** that wires everything together
- `config/env.ts` — env var access lives here

To swap in a real database, replace `InMemoryTaskRepository` with e.g. a `PrismaTaskRepository` — **no other layer changes**.

### `src/interfaces/` — the adapters

Entry points: HTTP route handlers, React pages, CLI commands. Thin glue that calls use cases.

- `http/TaskController.ts` — validates input, invokes a use case, returns DTOs
- `http/handlers.ts` — Next.js `Route Handler` wrappers
- `web/pages/HomePage.tsx` — server component rendering the home page
- `web/components/TaskList.tsx` — pure presentational component (consumes `TaskDto`)
- `web/layout/RootLayout.tsx` — root HTML layout
- `web/styles/globals.css` — Tailwind directives

### `app/` — Next.js routing convention

Next.js requires its App Router files in either `app/` or `src/app/`. To keep all source inside the four clean architecture layers, the files in `app/` are **deliberately trivial**: they re-export pages/components from `src/interfaces/` and route handlers from `src/interfaces/http/handlers.ts`. No logic of any kind lives in `app/`.

```
app/
├── layout.tsx                              → uses interfaces/web/layout/RootLayout
├── page.tsx                                → uses interfaces/web/pages/HomePage
├── api/tasks/route.ts                      → uses interfaces/http/handlers
└── api/tasks/[id]/complete/route.ts        → uses interfaces/http/handlers
```

---

## The dependency rule (enforced)

| Layer            | May import from                                | Must NOT import from                |
| ---------------- | ---------------------------------------------- | ----------------------------------- |
| `domain`         | `domain` only                                  | application, infrastructure, interfaces |
| `application`    | `domain`, `application`                        | infrastructure, interfaces          |
| `infrastructure` | `domain`, `application`, `infrastructure`      | interfaces                          |
| `interfaces`     | `application`, `interfaces` (+ infra composition root) | `domain` directly, infrastructure internals |

These rules are encoded in:

- `CLAUDE.md` + per-layer `CLAUDE.md` files (for AI agents)
- `architecture.json` (machine-readable)
- `.eslintrc.json` `no-restricted-imports` rules (for humans and CI)

---

## Path aliases

Configured in `tsconfig.json`:

```ts
import { Task } from "@/domain/entities/Task";
import { CreateTaskUseCase } from "@/application/use-cases/CreateTaskUseCase";
import { container } from "@/infrastructure/composition/container";
import { TaskController } from "@/interfaces/http/TaskController";
```

---

## Adding a new feature — the recipe

1. **Model it in `domain/`** — entity, value objects, repository interface.
2. **Write a use case in `application/`** — accept a DTO, return a DTO.
3. **Implement infrastructure in `infrastructure/`** — fulfill the repository interface; register in `container.ts`.
4. **Expose it in `interfaces/`** — controller + Next.js route handler that calls the use case.

Never skip a layer. Never invert the arrows.
