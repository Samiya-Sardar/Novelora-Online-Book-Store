# AGENTS.md — Novelora Project Guidelines & System Manual

> **CRITICAL DIRECTIVE FOR ALL AI AGENTS:**
> Read and understand this document completely before analyzing, proposing, or modifying any code in this repository.

---

## 1. Absolute Rule: Database Access & Mutations

### 1.1 Strict Read-Only Database Policy
- **Agents must treat all databases as STRICTLY READ-ONLY.**
- AI agents are **FORBIDDEN** from directly running any schema-altering, data-mutating, or procedure-creating commands (`INSERT`, `UPDATE`, `DELETE`, `DROP`, `ALTER`, `TRUNCATE`, `CREATE PROCEDURE`, `REPLACE`, etc.) against the database.

### 1.2 Database Change Protocol
If a new feature, bug fix, or optimization requires database changes:
1. **Formulate the SQL Query / Stored Procedure**: Write clean, commented, and production-ready SQL scripts.
2. **Present to User**: Provide the exact SQL query / DDL script to the user in your response.
3. **Wait for User Execution**: Explain the intent, affected tables/columns, and expected outcome. The **user** will review and execute the query manually in their MySQL client.
4. **Never bypass this rule.**

---

## 2. Project Architecture & Overview

Novelora is a full-stack e-commerce web platform for buying and managing books, featuring role-based access for **Customers (Users)** and **Administrators (Admins)**.

### Monorepo Structure
```
Novelora/
├── novelora/                     # Frontend: React SPA (Port: 3000)
│   ├── public/                   # Static public assets
│   ├── src/
│   │   ├── assets/
│   │   │   ├── Css/              # Dedicated CSS styling per page/component
│   │   │   └── Images/           # Visual assets & placeholders
│   │   ├── Components/           # Shared components (Sidebars, SearchBar, Protected routes)
│   │   ├── Pages/                # View pages (Login, Register, Admin, User, Catalog, Cart, etc.)
│   │   ├── App.js                # Main router configuration & ToastContainer
│   │   └── index.js              # React entry point
│   └── package.json
│
├── NoveloraSpring/
│   └── NoveloraAPI/              # Backend: Java Spring Boot REST API (Port: 8080)
│       ├── src/main/java/com/novelora/NoveloraAPI/
│       │   ├── config/           # Security & CORS configuration (CorsConfig)
│       │   ├── controller/       # REST API endpoints (@RestController, @CrossOrigin)
│       │   ├── dto/              # Data Transfer Objects for request/response payloads
│       │   ├── entity/           # JPA Entities (where applicable)
│       │   ├── repository/       # Data layer using JdbcTemplate & SimpleJdbcCall
│       │   ├── service/          # Business logic layer
│       │   └── NoveloraApiApplication.java
│       ├── src/main/resources/
│       │   └── application.properties # DB connection (MySQL localhost:3306), Razorpay credentials
│       └── pom.xml
│
├── BookStore.sql                 # MySQL schema & stored procedures for Books & Categories
├── Cart.sql                      # MySQL schema & stored procedures for Cart operations
├── Orders.sql                    # MySQL schema & stored procedures for Orders & Order Items
├── Page 1.sql                    # MySQL schema & stored procedures for Users & Authentication
└── agents.md                     # This instructions document
```

---

## 3. Data Flow & Architectural Pattern

Novelora follows an explicit **N-Tier Stored-Procedure-Centric Architecture**:

```
[React Frontend] (Port: 3000)
       │
       │ HTTP / Axios (JSON)
       ▼
[Spring Boot Controller] (@RestController / @CrossOrigin)
       │
       ▼
[Service Layer] (@Service)
       │
       ▼
[Repository Layer] (@Repository using JdbcTemplate & SimpleJdbcCall)
       │
       │ CallableStatement
       ▼
[MySQL Database] (Novelora, localhost:3306)
  └── Stored Procedures (LoginUser, AddBook, AddToCart, PlaceOrder, etc.)
```

### Key Execution Characteristics:
1. **Stored Procedures Own the Business Logic in the DB**:
   - Core operations (user authentication, duplicate book checks, cart quantity increment vs insert, order placement and stock deduction) are implemented inside MySQL Stored Procedures.
2. **Spring Boot Repositories use `SimpleJdbcCall`**:
   - Repositories configure `SimpleJdbcCall(jdbcTemplate).withProcedureName("<ProcedureName>")`.
   - Input values are bound via `MapSqlParameterSource` or declared `SqlParameter`.
   - Output parameters (`OUT p_message`, `p_out_userid`, etc.) are mapped into DTOs and returned.
3. **Session & Auth Management in Frontend**:
   - Authentication is stateful on the client via `localStorage.getItem("user")`.
   - User object stored upon successful login:
     ```json
     {
       "userId": 1,
       "username": "...",
       "name": "...",
       "email": "...",
       "role": "Admin" | "User",
       "message": "SUCCESS"
     }
     ```
   - Routes are guarded via `<Protected allowedRole="...">`.

---

## 4. Database Schema & Stored Procedures Map

### 4.1 Database: `Novelora` (MySQL)

| Table | Purpose | Key Columns |
|---|---|---|
| `users` | User credentials and profile | `user_id`, `user_name`, `full_name`, `email_id`, `password`, `role` ('Admin', 'User'), `created_at` |
| `Categories` | Book genres | `category_id`, `category_name`, timestamps |
| `Books` | Book inventory catalog | `book_id`, `title`, `author`, `category_id`, `publisher`, `publication_year`, `language`, `description`, `price`, `stock_quantity`, `image_url`, `status` ('Available', 'Out Of Stock') |
| `Cart` | Customer shopping cart items | `cart_id`, `user_id`, `book_id`, `quantity`, `created_at` (Cascades on user/book delete) |
| `orders` | Placed customer orders | `order_id`, `user_id`, `full_name`, `email`, `phone`, address details, `payment_method`, `subtotal`, `shipping_charge`, `total_amount`, `order_status`, `order_date` |
| `order_items` | Individual items inside an order | `order_item_id`, `order_id`, `book_id`, `quantity`, `price` |

### 4.2 Key Stored Procedures & Scripts
- `Page 1.sql`: `LoginUser(IN p_username, IN p_password, OUT ...)`, user registration procedures.
- `BookStore.sql`: `AddBook(...)` (checks if title+author exists, dynamically computes 'Available' / 'Out Of Stock').
- `Cart.sql`: `AddToCart(IN p_user_id, IN p_book_id, OUT p_message)` (inserts quantity=1 if absent, updates quantity += 1 if present).
- `Orders.sql`: `PlaceOrder(...)` (creates order record, copies cart items into order_items, clears cart).

---

## 5. Roles & Navigation Structure

### 5.1 Public Routes
- `/`: Registration (`Register.js`)
- `/login`: Login (`Login.js`)

### 5.2 User Routes (`allowedRole="User"`)
- `/user`: User Dashboard & Discovery (`UserHomePage.js`)
- `/bookcatalog`: Browsable Book Catalog with filters (`BookCatalog.js`)
- `/book/:id`: Detailed book view (`BookDetails.js`)
- `/cart`: Shopping Cart (`Cart.js`)
- `/checkout`: Checkout with Address & Payment (COD / Razorpay) (`Checkout.js`)
- `/myorders`: Customer order tracking & history (`MyOrders.js`)

### 5.3 Admin Routes (`allowedRole="Admin"`)
- `/admin`: Admin Dashboard (`AdminHomePage.js`)
- `/manageuser`: View and update user roles (`ManagaUsers.js`)
- `/addbook`: Form to publish new books (`AddBook.js`)
- `/managebook`: Inventory list, stock updating, category filtering, and book deletion (`ManageBooks.js`)

---

## 6. Guidelines for Creating New Functionalities Going Forward

Any agent implementing a new feature MUST follow this 4-step pipeline in order:

### Step 1: Database & SQL Design (Read-Only Policy)
1. Determine if schema modifications or new stored procedures are required.
2. Draft the exact SQL statements (`CREATE TABLE`, `ALTER TABLE`, `CREATE PROCEDURE`).
3. **STOP AND PROMPT THE USER**: Output the SQL code in the chat. Instruct the user to execute it on MySQL.
4. Only proceed to backend/frontend changes once the user confirms or provides approval.

### Step 2: Spring Boot Backend Implementation
1. **DTO (`dto/`)**: Create request and response DTO classes with getters, setters, and constructors.
2. **Repository (`repository/`)**:
   - Annotate with `@Repository`.
   - Inject `JdbcTemplate`.
   - Call the MySQL stored procedure using `SimpleJdbcCall` or execute prepared parameterized SQL queries.
3. **Service (`service/`)**:
   - Annotate with `@Service`.
   - Implement business validation and delegate to the repository.
4. **Controller (`controller/`)**:
   - Annotate with `@RestController` and `@CrossOrigin(origins = "http://localhost:3000")` (or `*`).
   - Use standard REST conventions (`@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`).
   - Use `@RequestBody`, `@PathVariable`, or `@RequestParam` as appropriate.

### Step 3: React Frontend Implementation
1. **Page/Component (`src/Pages/` or `src/Components/`)**:
   - Build functional React components using React hooks (`useState`, `useEffect`, `useNavigate`).
   - Extract logged-in user info using `JSON.parse(localStorage.getItem("user"))`.
2. **Styling (`src/assets/Css/`)**:
   - Create or update the corresponding CSS file.
   - Maintain styling consistency with Novelora's existing theme (Bootstrap 5 + custom CSS).
3. **API Call**:
   - Use `axios` to invoke `http://localhost:8080/<endpoint>`.
   - Use `toast.success()` and `toast.error()` from `react-toastify` for user feedback.
4. **Routing (`src/App.js`)**:
   - Register new paths in `App.js`.
   - Wrap role-restricted paths in `<Protected allowedRole="...">`.
5. **Sidebar Navigation**:
   - If user-accessible, add link to `src/Components/UserSideBar.js`.
   - If admin-accessible, add link to `src/Components/SideBar.js`.

### Step 4: Verification & Quality Checklist
- [ ] No hardcoded passwords, credentials, or secrets in code.
- [ ] Responsive design verified with Bootstrap grid.
- [ ] Edge cases handled (e.g. empty cart, out of stock, unauthenticated redirects).
- [ ] Clean, error-free console logs.

---

## 7. AWS Infrastructure Analysis Instructions

You have access to the AWS account through AWS CLI.

### Authentication
- Always use AWS CLI profile: `samiya-readonly`.
- Default AWS region: `ap-south-1`.
- Never use the default AWS profile.
- Never use administrator or root credentials.

### Working Rules
- Execute AWS CLI commands directly through PowerShell.
- Analyse actual AWS resources and configurations.
- Use AWS CLI JSON output where appropriate.
- Explain findings in simple technical language.
- Identify security misconfigurations, unnecessary exposure, and cost optimisation opportunities.
- Provide recommendations based on actual infrastructure findings.

### Strict Security Restrictions
- READ-ONLY access only.
- Never create, modify, update, delete, or deploy AWS resources.
- Never execute commands that change AWS configurations.
- Never request or expose access keys, secret keys, passwords, or MFA codes.
- Ask before performing any action outside read-only inspection.

### Reporting
For every audit, provide:
1. Resources discovered.
2. Current configurations.
3. Security findings.
4. Risk severity.
5. Recommended remediation.
6. Estimated cost optimisation opportunities.

Always verify the AWS identity before starting an audit.
