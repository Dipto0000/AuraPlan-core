/**
 * All SQL query strings live here rather than being scattered across
 * repository files. This keeps the SQL visible, reviewable, and easy to
 * tune without touching application logic.
 */
export const SQL = {
  // ── Todos ────────────────────────────────────────────────────────────

  CREATE_TODOS_TABLE: `
    CREATE TABLE IF NOT EXISTS todos (
      id          SERIAL        PRIMARY KEY,
      title       VARCHAR(255)  NOT NULL,
      description TEXT,
      status      VARCHAR(20)   NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'in_progress', 'completed')),
      created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
      updated_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    );
  `,

  INSERT_TODO: `
    INSERT INTO todos (title, description)
    VALUES ($1, $2)
    RETURNING *;
  `,

  FIND_ALL_TODOS: `
    SELECT * FROM todos
    ORDER BY created_at DESC
    LIMIT $1 OFFSET $2;
  `,

  COUNT_TODOS: `
    SELECT COUNT(*)::int AS total FROM todos;
  `,

  FIND_TODO_BY_ID: `
    SELECT * FROM todos WHERE id = $1;
  `,

  UPDATE_TODO: `
    UPDATE todos
    SET
      title       = COALESCE($1, title),
      description = COALESCE($2, description),
      status      = COALESCE($3, status),
      updated_at  = NOW()
    WHERE id = $4
    RETURNING *;
  `,

  DELETE_TODO: `
    DELETE FROM todos WHERE id = $1
    RETURNING *;
  `,
} as const;
