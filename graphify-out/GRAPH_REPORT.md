# Graph Report - New_Team_Project_With_Nodejs  (2026-11-29)

## Corpus Check
- 30 files · ~23,699 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .bkp 1)

## Summary
- 195 nodes · 298 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- devDependencies
- app.js
- rules
- categoriesController.js
- 1795859902955_create-categories.js
- index.js
- migration_exec.js
- scripts
- databaseSeeder.js

## God Nodes (most connected - your core abstractions)
1. `rules` - 17 edges
2. `AppError` - 11 edges
3. `dataResponse()` - 9 edges
4. `drizzle-orm` - 9 edges
5. `parsePositiveInt()` - 6 edges
6. `createCategory` - 6 edges
7. `updateCategory` - 6 edges
8. `express` - 6 edges
9. `getSubCategoriesBasedOnMainCategories` - 5 edges
10. `getCategoryById` - 5 edges

## Surprising Connections (you probably didn't know these)
- `getSubCategoriesBasedOnMainCategories` --calls--> `AppError`  [EXTRACTED]
  app/controllers/categoriesController.js → utils/appError.js
- `getCategoryById` --calls--> `AppError`  [EXTRACTED]
  app/controllers/categoriesController.js → utils/appError.js
- `getCategoryBySlug` --calls--> `AppError`  [EXTRACTED]
  app/controllers/categoriesController.js → utils/appError.js
- `createCategory` --calls--> `AppError`  [EXTRACTED]
  app/controllers/categoriesController.js → utils/appError.js
- `updateCategory` --calls--> `AppError`  [EXTRACTED]
  app/controllers/categoriesController.js → utils/appError.js

## Import Cycles
- None detected.

## Communities (11 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (42): author, bugs, url, dependencies, bcryptjs@^3.0.3, drizzle-orm@^0.45.4, express-rate-limit@^8.7.5, express-xss-sanitizer@^1.1.1 (+34 more)

### Community 1 - "devDependencies"
Cohesion: 0.07
Nodes (27): devDependencies, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-airbnb@^19.0.4, eslint-config-prettier@^10.1.8, eslint-plugin-import@^2.32.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-n@^17.0.0 (+19 more)

### Community 2 - "app.js"
Cohesion: 0.16
Nodes (9): app, db, pool, express@^5.3.0, express, router, router, router (+1 more)

### Community 3 - "rules"
Cohesion: 0.07
Nodes (29): env, es2022, es6, node, extends, parserOptions, ecmaVersion, sourceType (+21 more)

### Community 4 - "categoriesController.js"
Cohesion: 0.37
Nodes (12): createCategory, dataResponse(), deleteCategory, getAllCategories, getCategoryById, getCategoryBySlug, getMainCategories, getSubCategoriesBasedOnMainCategories (+4 more)

### Community 5 - "1795859902955_create-categories.js"
Cohesion: 0.15
Nodes (3): shorthands, shorthands, shorthands

### Community 7 - "index.js"
Cohesion: 0.45
Nodes (7): categories, productItems, products, categoriesRelations, productItemsRelations, ProductsRelations, drizzle-orm

### Community 8 - "migration_exec.js"
Cohesion: 0.22
Nodes (5): args, binPath, migrationsDir, dotenv@^18.0.10, dotenv

### Community 9 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, migrate:create, migrate_db, start, start:prod

### Community 12 - "databaseSeeder.js"
Cohesion: 0.12
Nodes (16): buildIdMap(), db, deleteData(), finish(), importData(), insertInBatches(), mainCategoriesData, pool (+8 more)

## Knowledge Gaps
- **3 isolated node(s):** `airbnb`, `plugin:node/recommended`, `plugin:prettier/recommended`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 77 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `index.js` to `package.json`, `app.js`, `categoriesController.js`, `databaseSeeder.js`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `airbnb`, `plugin:node/recommended`, `plugin:prettier/recommended` to the rest of the system?**
  _3 weakly-connected nodes found - possible missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.059800664451827246 - nodes in this community are weakly interconnected._
- **Why does `dotenv` connect `migration_exec.js` to `package.json`, `app.js`, `databaseSeeder.js`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `package.json` to `migration_exec.js`, `app.js`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `rules` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._