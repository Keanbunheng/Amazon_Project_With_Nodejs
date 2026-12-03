# Project Context

Last reviewed: 2026-12-03

This file is a durable working summary of the repository. A code graph is available in `graphify-out/graph.json` and is refreshed with Graphify after code changes.

## Project purpose

This repository contains an Amazon-style ecommerce application with two connected parts:

- The Node.js API at the repository root, built with Express, PostgreSQL, and Drizzle ORM.
- The React UI in `Projects/`, built with React, TypeScript, Vite, Ant Design, Zustand, Axios, and React Router.

The UI uses the current Node.js API as its backend; API integration must preserve the API's `/api/v1` route contracts and run against `http://localhost:3000` during local development.

The project is a learning exercise for building an Amazon-inspired e-commerce application **piece by piece**. Match useful e-commerce behavior and information structure without copying Amazon branding or proprietary implementation.

## Learning roadmap

1. Product discovery: categories, subcategories, products, variants, search, filtering, and product-detail pages.
2. Shopping cart: variant selection, Zustand state, guest/authenticated carts, quantities, totals, and later database persistence.
3. Authentication: registration, login, secure sessions or JWT, protected customer/admin routes, and roles.
4. Checkout and orders: addresses, checkout, order records, inventory updates, customer history, and admin order management.
5. Production quality: validation, tests, loading/error states, pagination, indexes, environment configuration, and deployment.

The preferred milestone sequence is to implement complete vertical slices: migration/model -> API -> React types/request helper -> UI -> tests.

## Runtime flow

```text
server.js
  -> app.js
      -> JSON and URL-encoded request parsing
      -> /api/v1/categories
      -> /api/v1/products
      -> /api/v1/product_items
      -> fallback 404 AppError
      -> global error controller
```

`server.js` starts Express on port 3000, imports the PostgreSQL pool, checks database connectivity, and handles unhandled promise rejections.

`app.js` owns middleware and route mounting. The API version is currently `v1`.

## Repository areas

- `Projects/`: React + TypeScript ecommerce UI. It is a separate Vite/pnpm package and communicates with the Node.js API.
- `app/models/`: Drizzle table definitions and relations.
- `app/controllers/`: request handlers and error handling.
- `routes/`: Express routers.
- `database/migrations/`: PostgreSQL schema migrations managed by `node-pg-migrate`.
- `database/seeders/`: relational development-data seeder and JSON seed datasets.
- `utils/`: reusable error and async-handler utilities.
- `project_architechture/`: Draw.io database diagram and API design notes.
- `activity_to_do_list/`: personal implementation plan and progress tracker.
- `graphify-out/`: project knowledge and future graphify outputs.

Frontend-specific context is available at `Projects/graphify-out/PROJECT_CONTEXT.md`.

## React UI area

`Projects/` is the frontend application for this repository. It is not a separate backend or unrelated demo:

- Entry point: `Projects/src/main.tsx`
- Application routes: `Projects/src/App.tsx`
- Shared layout: `Projects/src/mainLayoutPage/MainLayoutPage.tsx`
- Header, sidebar, footer, and content components: `Projects/src/components/`
- Page implementations: `Projects/src/pages/`
- Zustand shared state: `Projects/src/store/generalStore.ts`
- API configuration: `Projects/src/Utils/config.ts`
- Shared Axios wrapper: `Projects/src/Utils/request.ts`

The frontend uses `Projects/src/Utils/request.ts` to send requests to `config.base_url`, which is currently `http://localhost:3000/api/v1/`. API routes currently include:

- `/api/v1/categories`
- `/api/v1/products`
- `/api/v1/productItem`

The Vite development server runs in `Projects/`, while the Express API runs from the repository root on port `3000`. CORS in `app.js` includes localhost ports `5173`, `5174`, and `3001` for local UI development.

Frontend changes must keep UI types and request payloads aligned with the Drizzle models and Express controllers. In particular, category UI types in `Projects/src/pages/management/productManagement/categories/categoryTypes.ts` align with `app/models/categoriesModel.js` and `app/controllers/categoriesController.js`.

## Database model

```text
Categories 1 ──── many Products 1 ──── many Product_Items
    ^
    └──── self-reference: parent category -> child categories
```

Tables currently represented by both migrations and Drizzle models:

- `categories`: hierarchical product categories, slug, description, active flag, timestamps.
- `products`: category, name, brand, description, image, and `draft`/`active`/`archived` status.
- `product_items`: product variants/SKUs, prices, inventory, JSON attributes, weight, image, and default flag.

Foreign-key behavior:

- Category parent deletion sets `parent_category_id` to `NULL`.
- Product category deletion is restricted.
- Product-item product deletion is restricted.

## Category feature status

`app/controllers/categoriesController.js` contains these async handlers, all wrapped with `catchAsync`:

- `getAllCategories`
- `getMainCategories`
- `getSubCategoriesBasedOnMainCategories`
- `getCategoryById`
- `getCategoryBySlug`
- `createCategory`
- `updateCategory`
- `deleteCategory`

The controller now intentionally has no local `try/catch` blocks. Rejected promises are forwarded by `utils/catchAsync.js` to the global error middleware.

The category router registers the collection, main-category, subcategory, slug lookup, ID lookup, create, update, and soft-delete endpoints.

## Change log — 2026-11-29

- Completed category route registration for main categories, subcategories, slug lookup, ID lookup, update, and soft delete.
- Standardized category success responses through `dataResponse`, including an optional success message and list result count.
- Consolidated category operational errors through `AppError` and the shared error middleware.
- Added database startup connectivity checking and idle-client error handling; enabled static-file serving and corrected the global-error-handler import casing.
- Added a development database seeder that imports or clears relational category, product, and product-item data inside transactions. It remaps source IDs so foreign-key relationships remain valid.
- Added development seed datasets: 20 main categories, 50 subcategories, 200 products, and 400 product items.
- Updated the backend implementation activity tracker.

## Product feature status

`productsRoute.js`, `productItemRoute.js`, `FactoryController.js`, and product-related controllers are currently placeholders. The next major implementation phase is product and product-item CRUD, followed by wiring those handlers into routes.

## Planning documents

`activity_to_do_list/1_Step_BackEnd/Api.txt` records that migrations, models, model exports, factory/error-controller setup, and category controller work have been started or completed. It lists the category endpoint plan and remaining controller/route work.

`project_architechture/db_diagram/Amazon_Product_Diagram.drawio` documents the three-table ecommerce schema and relationships.

`project_architechture/api_diagram/api.md` and `database/seeders/seeders.md` are currently empty and can be expanded as the API and seed data are developed.

## Known follow-up items

1. Implement product controllers and routes.
2. Implement product-item controllers and routes.
3. Add automated API tests for the completed category routes and seeder workflow.
4. Document the seeding commands and API endpoints.
5. Review the production error handler for duplicate responses and consistent behavior outside development/production modes.
6. Keep Drizzle models, migrations, and the Draw.io diagram synchronized. In particular, compare uniqueness/index definitions for category names and product-item SKUs.

## Working conventions

- Use `catchAsync` for async Express handlers.
- Use `AppError` for operational errors that should reach the global error middleware.
- Keep database schema changes in migrations and mirror them in Drizzle models.
- Treat `Projects/` as the React + TypeScript UI for the Node.js API at the repository root.
- Update shared API types and request code together when backend endpoint contracts change.
- Run frontend package commands inside `Projects/` with `pnpm`.
- Run backend package commands from the repository root.
- Update the activity list when a feature is completed.
- Update the architecture diagrams when relationships or API flows change.
