import pool from "../config/db.js";
export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'student'
CHECK (role IN ('admin', 'teacher', 'student')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT");
    //admins can disableaccount (is_active = false) and enable it again.
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE");
}

const PUBLIC_COLUMNS = "id, name, email, role, created_at, avatar_url, is_active";
export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
export async function createUser(name, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
VALUES ($1, $2, $3)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash],
  );
  return result.rows[0];
}

export async function findAuthById(id) {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
}

export async function updateUserName(id, name) {
  const result = await pool.query(
    `UPDATE users SET name = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [name, id],
  );
  return result.rows[0];
}

export async function updateUserAvatar(id, avatarUrl) {
  const result = await pool.query(
    `UPDATE users SET avatar_url = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarUrl, id],
  );
  return result.rows[0];
}

export async function updateUserPassword(id, passwordHash) {
  await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [passwordHash, id]);
}