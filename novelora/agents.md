# AGENTS.md — Novelora Project Guidelines & System Manual

> **Critical directive:** Read this document completely before analyzing, proposing, or modifying code in this repository.

## 1. Database access and mutations

Databases are strictly read-only for AI agents. Never directly execute `INSERT`, `UPDATE`, `DELETE`, `DROP`, `ALTER`, `TRUNCATE`, `CREATE PROCEDURE`, `REPLACE`, or any other schema/data mutation against a database.

If a change requires the database:

1. Draft the exact, commented, production-ready SQL or stored-procedure script.
2. Present it to the user, including affected tables/columns and expected outcome.
3. Wait for the user to review and execute it manually.
4. Do not bypass this process.

## 2. Project overview

Novelora is a React single-page bookstore/e-commerce frontend. It supports customer browsing, cart and checkout flows, order history, registration/login, and admin book/user management. The backend is a separate Spring Boot REST API expected at `http://localhost:8080`; its source and SQL files are not currently part of this frontend repository.

### Repository layout

```text
public/                 Static assets and CRA metadata
src/
  Pages/                Route-level screens and page-local API/state logic
  Components/           Shared navigation, sidebars, search, and auth guard
  assets/Css/           Page and component stylesheets
  assets/Images/        Image assets
  App.js                React Router route table and toast container
  index.js              React/bootstrap entry point
package.json            CRA scripts and frontend dependencies
```

## 3. Runtime architecture and data flow

```text
React SPA (localhost:3000)
  -> Axios JSON request
Spring Boot REST API (localhost:8080; external to this repo)
  -> service/repository layer
Database and stored procedures (external; agent access remains read-only)
```

The frontend keeps the successful login response in `localStorage` under `user`. `Protected` reads that object and permits routes only when the stored `role` matches `Admin` or `User`. Pages use React hooks for local state and call the API directly with Axios. Toasts are provided by `react-toastify`.

The currently used API contract includes:

| Area | Endpoints used by the frontend |
|---|---|
| Auth | `POST /register`, `POST /login` |
| Catalog | `GET /books`, `GET /book/:id`, `GET /categories` |
| Admin books | `POST /addbook`, `POST /updatebook`, `POST /deletebook` |
| Admin users | `GET /users`, `POST /adduser`, `POST /deleteuser`, `POST /userrole` |
| Cart | `GET /cart/:userId`, `POST /addtocart`, `/cart/increase/:cartId`, `/cart/decrease/:cartId`, `/cart/remove/:cartId` |
| Orders/payment | `POST /placeOrder`, `GET /orders/:userId`, `POST /createRazorpayOrder` |
| Profile/addresses | Must match the backend contract; inspect existing calls before adding or changing an endpoint. |

## 4. Routes and roles

Public: `/` registration and `/login`.

Customer routes: `/user`, `/bookcatalog`, `/book/:id`, `/cart`, `/checkout`, `/myorders`, and profile functionality.

Admin routes: `/admin`, `/manageuser`, `/addbook`, and `/managebook`. Admin routes must be wrapped with `Protected allowedRole="Admin"`; customer-only routes must use `Protected allowedRole="User"` where appropriate.

## 5. Rules for new functionality

1. Inspect the existing route, component, API payload, and styles before editing.
2. Decide whether a backend/database change is required. If yes, stop at the SQL handoff described in section 1; do not invent or execute mutations.
3. Preserve the existing API contract unless the user explicitly approves a coordinated backend change.
4. Keep page UI in `src/Pages`, reusable UI in `src/Components`, and matching styles in `src/assets/Css`.
5. Use React hooks and Axios consistently. Handle loading, empty, error, unauthenticated, and out-of-stock states.
6. Keep email immutable in profile editing unless the user explicitly changes this requirement.
7. Use the shared theme tokens/layout so light and dark modes remain visually consistent across all screens.
8. Add/update routes and sidebar navigation when a feature is user- or admin-facing.
9. Never hardcode credentials or secrets. Do not leave debugging logs in production paths.
10. Verify with `npm test` and/or `npm run build` when practical, and report any pre-existing failures separately.

## 6. Change handoff

Every implementation report should state what changed, which API contract it relies on, verification performed, and any backend/SQL action the user must execute manually.
