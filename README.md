# AuraPlan Core ✨

A minimal todo app backend built with **TypeScript + Express.js + PostgreSQL**.

Created as a learning project to demonstrate **OOP design patterns** and
**basic-to-intermediate SQL** — no ORM, no auth, no bloat.

---

## Project structure

```
src/
├── index.ts                  # Entry point — boots Express & DB
├── config.ts                 # Environment-based configuration
├── types/
│   └── todo.ts               # Todo entity, DTOs, enums
├── database/
│   ├── connection.ts         # [Singleton] DB pool manager
│   ├── migrations.ts         # Schema migrations (idempotent)
│   └── queries.ts            # Centralised SQL constants
├── repositories/
│   ├── base.repository.ts    # [Abstract Repository] Generic CRUD contract
│   └── todo.repository.ts    # [Concrete] Todo persistence
├── factories/
│   └── todo.factory.ts       # [Factory] Object creation & response formatting
├── services/
│   └── todo.service.ts       # Business logic & validation
├── routes/
│   └── todo.routes.ts        # Express route handlers
└── middlewares/
    └── error.middleware.ts   # Global error handler
```

## Design patterns used

| Pattern        | Where | Purpose |
|----------------|-------|---------|
| **Singleton**  | `database/connection.ts` | Single `pg.Pool` instance across the entire app |
| **Repository** | `repositories/base.repository.ts` + `todo.repository.ts` | Abstracts persistence behind a clean domain interface |
| **Factory**    | `factories/todo.factory.ts` | Centralises object creation and response formatting |

## Getting started

### 1. Prerequisites

- **Node.js** ≥ 22
- **PostgreSQL** ≥ 16 (local, Docker, or cloud)

### 2. Set up environment

```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the database

```sql
CREATE DATABASE auraplan;
```

### 5. Run migrations

```bash
npm run migrate
```

### 6. Start the dev server

```bash
npm run dev
```

Server starts at **http://localhost:3000**.

## API endpoints

| Method   | Path               | Description          |
|----------|--------------------|----------------------|
| `GET`    | `/health`          | Health check         |
| `POST`   | `/api/todos`       | Create a todo        |
| `GET`    | `/api/todos`       | List todos (paginated) |
| `GET`    | `/api/todos/:id`   | Get a single todo    |
| `PUT`    | `/api/todos/:id`   | Update a todo        |
| `DELETE` | `/api/todos/:id`   | Delete a todo        |

### Example: create a todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn OOP patterns", "description": "Singleton, Repository, Factory"}'
```

### Example: list todos

```bash
curl "http://localhost:3000/api/todos?page=1&limit=10"
```

## Database schema

```sql
CREATE TABLE todos (
  id          SERIAL        PRIMARY KEY,
  title       VARCHAR(255)  NOT NULL,
  description TEXT,
  status      VARCHAR(20)   NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'in_progress', 'completed')),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
```

## Commands

| Command              | Description                |
|----------------------|----------------------------|
| `npm run dev`        | Start dev server with watch mode |
| `npm run build`      | Compile TypeScript to JS   |
| `npm start`          | Run compiled JS            |
| `npm run migrate`    | Run database migrations    |
| `npm run typecheck`  | Type-check without emitting |

---

*Built for learning 🎓 — OOP patterns + raw PostgreSQL in action.*
