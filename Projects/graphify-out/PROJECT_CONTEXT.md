# Projects UI Context

Last reviewed: 2026-12-03

## Purpose

`Projects/` is the React + TypeScript frontend for this repository. It uses Vite and communicates with the Node.js/Express API at the repository root.

Its purpose is to practice building an Amazon-inspired e-commerce application incrementally. Implement real customer and administrator workflows as complete database/API/UI slices rather than isolated mock screens.

The frontend roadmap is product discovery, shopping cart, authentication, checkout/orders, and production quality.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Zustand
- Axios
- Tailwind CSS v4 (`antd` is legacy only—do not use it for new or updated UI)
- pnpm

## API integration

The frontend connects to the Node.js API through:

- `src/Utils/config.ts`: API base URL and static image path
- `src/Utils/request.ts`: shared Axios request wrapper

The local API base URL is `http://localhost:3000/api/v1/`. The Express server exposes:

- `/api/v1/categories`
- `/api/v1/products`
- `/api/v1/productItem`

When backend routes or response shapes change, update the frontend request helpers and matching TypeScript interfaces together. The category UI in `src/pages/management/productManagement/categories/` should remain aligned with the backend category model and controller.

## Runtime structure

- `src/main.tsx`: React/Vite entry point
- `src/App.tsx`: BrowserRouter and route declarations
- `src/mainLayoutPage/MainLayoutPage.tsx`: shared application layout
- `src/components/`: reusable header, sidebar, footer, and product-management components
- `src/pages/`: route-level pages
- `src/store/generalStore.ts`: shared Zustand state
- `src/Data/sideBarData/`: sidebar menu configuration

## Agent conventions

- Read this file when planning new frontend features or checking conventions; read `GRAPH_REPORT.md` only for broad architecture reviews.
- Use Graphify queries before source searches for cross-file or relationship questions; skip Graphify for single-file edits.
- Run package commands inside `Projects/` with `pnpm`, never with `npm`.
- Preserve current route contracts and API response handling.
- Update this context and `Projects/graphify-out/` after structural frontend changes.
