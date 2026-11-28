# Project Context

Last reviewed: 2026-11-29

This file is a durable working summary of the repository. It was created from a read-only scan because the `graphify` command is not currently available in PATH.

## Project purpose

This is an Amazon-style ecommerce backend built with Node.js, Express, PostgreSQL, and Drizzle ORM.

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

- `app/models/`: Drizzle table definitions and relations.
- `app/controllers/`: request handlers and error handling.
- `routes/`: Express routers.
- `database/migrations/`: PostgreSQL schema migrations managed by `node-pg-migrate`.
- `database/seeders/`: intended location for seed-data documentation or scripts.
- `utils/`: reusable error and async-handler utilities.
- `project_architechture/`: Draw.io database diagram and API design notes.
- `activity_to_do_list/`: personal implementation plan and progress tracker.
- `graphify-out/`: project knowledge and future graphify outputs.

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

The category router currently registers only:

- `GET /api/v1/categories`
- `POST /api/v1/categories`

The remaining category handlers are implemented and exported but still need route registration.

## Product feature status

`productsRoute.js`, `productItemRoute.js`, `FactoryController.js`, and product-related controllers are currently placeholders. The next major implementation phase is product and product-item CRUD, followed by wiring those handlers into routes.

## Planning documents

`activity_to_do_list/1_Step_BackEnd/Api.txt` records that migrations, models, model exports, factory/error-controller setup, and category controller work have been started or completed. It lists the category endpoint plan and remaining controller/route work.

`project_architechture/db_diagram/Amazon_Product_Diagram.drawio` documents the three-table ecommerce schema and relationships.

`project_architechture/api_diagram/api.md` and `database/seeders/seeders.md` are currently empty and can be expanded as the API and seed data are developed.

## Known follow-up items

1. Register all implemented category handlers in `categoriesRoute.js`.
2. Implement product controllers and routes.
3. Implement product-item controllers and routes.
4. Add seed data and document the seeding process.
5. Review the production error handler for duplicate responses and consistent behavior outside development/production modes.
6. Keep Drizzle models, migrations, and the Draw.io diagram synchronized. In particular, compare uniqueness/index definitions for category names and product-item SKUs.
7. Install or expose the `graphify` CLI if a machine-generated graph is desired. Until then, this file is the durable project-context source.

## Working conventions

- Use `catchAsync` for async Express handlers.
- Use `AppError` for operational errors that should reach the global error middleware.
- Keep database schema changes in migrations and mirror them in Drizzle models.
- Update the activity list when a feature is completed.
- Update the architecture diagrams when relationships or API flows change.
