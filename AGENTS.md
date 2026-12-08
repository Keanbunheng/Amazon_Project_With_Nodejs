## Code Navigation & Knowledge Rules

Use the lightest lookup that fits the task:

- **Targeted single-file edit** (exact file path given and change is local, e.g., UI styling or single-function fix): Read the target file directly. **Skip** `graphify`, `PROJECT_CONTEXT.md`, and `GRAPH_REPORT.md`.
- **Exploration, impact check, or cross-file tracing** (finding routes, callers, DB/API connections, or unfamiliar modules): Run `graphify query "<question>"` first (`Projects/` for frontend, repo root for backend/full-stack) before grepping or reading multiple files, and pass this rule to code-exploring subagents. Use `graphify path "<A>" "<B>"`, `graphify explain "<concept>"`, or `graphify section "<heading>"` for narrower lookups, then read only located line ranges.
- **`PROJECT_CONTEXT.md`** (`graphify-out/` or `Projects/graphify-out/`): Read **only** when planning a new feature slice, checking the roadmap, or verifying backend/frontend conventions.
- **`GRAPH_REPORT.md`**: Read **only** for broad architecture reviews or when `graphify query` does not return enough context. Do **not** read it routinely.
- **Skip Graphify completely** for doc/config-only edits, running lint/tests/builds, debugging broken Graphify output, or when the user asks to skip it.
- **After modifying source code**: Run `graphify update .` in the changed scope (`Projects/` for frontend, repo root for backend/full-stack). Skip for doc/config-only edits.

## Project Stack & Tooling

- **Backend (repo root)**: Node.js, Express, PostgreSQL, Drizzle ORM (`/api/v1` at `http://localhost:3000/api/v1/`).
- **Frontend (`Projects/`)**: React, TypeScript, Vite, Tailwind CSS v4, Zustand, Axios, React Router (`antd` is legacy—do not use it).
- **Package manager**: Always use `pnpm` (never `npm`). Run frontend commands from `Projects/`.

## Engineering Rules

- **Scope & simplicity (Backend & full-stack)**: Avoid redundant code, unnecessary boilerplate, and over-engineering beyond the requested task.
- **Security**: Always report any security risks or vulnerabilities discovered in a task (e.g., missing validation, auth/RBAC gaps, injection, or exposed secrets) to the user.
- **Frontend UI**: Build and update UI with **Tailwind CSS v4** only; do **not** use Ant Design (`antd`) even where legacy dependencies exist.
- **Vertical slices**: Build incrementally (`DB/model -> API -> React types/requests -> UI -> tests`), finishing one user journey before starting unrelated work.
- **Data & contract sync**: Preserve existing category/product/product-item foundations and keep API contracts, React request helpers, and TypeScript types synchronized (no mock-only flows when an API exists).
