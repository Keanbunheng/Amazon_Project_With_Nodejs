## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- ALWAYS use `pnpm` instead of `npm` for all commands (installing, running scripts, etc.).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Project structure agents must know

This repository contains both the backend API and a frontend application:

- Repository root: Node.js, Express, PostgreSQL, and Drizzle ORM API.
- `Projects/`: React + TypeScript UI using Vite, Ant Design, Zustand, Axios, and React Router.
- The UI connects to the Node.js API at `/api/v1`; local API requests use `http://localhost:3000/api/v1/`.
- Read `graphify-out/PROJECT_CONTEXT.md` and `graphify-out/GRAPH_REPORT.md` before backend or frontend work.
- Read `Projects/graphify-out/PROJECT_CONTEXT.md`, `Projects/graphify-out/GRAPH_REPORT.md`, and `Projects/package.json` before modifying UI code.
- When changing API contracts, update the React request helpers and related TypeScript types together.
- Run frontend package commands with `pnpm` from `Projects/`.

## Project goal

Build an Amazon-inspired e-commerce learning project incrementally using the Node.js/Express/Drizzle backend and the React/TypeScript/Vite UI.

The goal is to practice real e-commerce engineering feature by feature, not to reproduce Amazon's branding or proprietary implementation exactly.

### Learning roadmap

All agents must consider this roadmap when planning or implementing work:

1. **Product discovery**
   - Complete categories and subcategories.
   - Implement products and product items.
   - Add product search, filtering, category pages, product lists, and product-detail pages.
   - Keep the database, API, React types, and UI connected.

2. **Shopping cart**
   - Support product variants and selected options.
   - Use Zustand for frontend cart state.
   - Calculate quantities and subtotals.
   - Support guest carts and later authenticated carts.
   - Persist cart data in the database when that phase begins.

3. **Authentication**
   - Add registration and login.
   - Use secure JWT or cookie-based sessions.
   - Protect customer and administrator routes.
   - Add customer and administrator roles.
   - Never store passwords or sensitive secrets insecurely.

4. **Checkout and orders**
   - Add shipping addresses and checkout.
   - Create order and order-item records.
   - Reduce inventory after a successful purchase.
   - Build customer order history.
   - Build administrator order management.

5. **Production quality**
   - Add validation and centralized API error handling.
   - Add API and React tests.
   - Improve loading, empty, and error states.
   - Add pagination and database indexes.
   - Configure development and production environments.
   - Prepare frontend and API deployment.

### Agent implementation principles

- Build features as vertical slices: database -> migration/model -> API -> React types/request helper -> UI -> tests.
- Finish one complete user journey before starting unrelated features.
- Preserve and strengthen the existing category, product, and product-item foundation.
- When a request is broad, infer the next practical roadmap slice and implement the smallest complete vertical slice unless the user specifies otherwise.
- Keep UI behavior aligned with backend contracts; do not create mock-only flows when the API feature can be integrated.
- Use the existing codebase conventions and Graphify context for navigation.
