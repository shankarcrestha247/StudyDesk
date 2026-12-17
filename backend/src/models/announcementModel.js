import pool from "../config/db.js";

export async function createAnnouncementsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS announcements (
id SERIAL PRIMARY KEY,
title VARCHAR(150) NOT NULL,
body TEXT NOT NULL,
author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP
)
`);
}

// Every read also fetches the author's name.
const SELECT_WITH_AUTHOR = `
SELECT a.id, a.title, a.body, a.created_at, a.updated_at, u.name AS author_name
FROM announcements a
LEFT JOIN users u ON u.id = a.author_id
`;

export async function findAllAnnouncements() {
  const result = await pool.query(
    `${SELECT_WITH_AUTHOR} ORDER BY a.created_at DESC, a.id DESC`,
  );
  return result.rows;
}

export async function findAnnouncementById(id) {
  const result = await pool.query(`${SELECT_WITH_AUTHOR} WHERE a.id = $1`, [id]);
  return result.rows[0];
}

export async function insertAnnouncement(title, body, authorId) {
  const result = await pool.query(
    "INSERT INTO announcements (title, body, author_id) VALUES ($1, $2, $3) RETURNING id",
    [title, body, authorId],
  );
  return findAnnouncementById(result.rows[0].id);
}

export async function updateAnnouncementById(id, title, body) {
  const result = await pool.query(
    "UPDATE announcements SET title = $1, body = $2, updated_at = NOW() WHERE id = $3 RETURNING id",
    [title, body, id],
  );
  if (result.rowCount === 0) return undefined;
  return findAnnouncementById(id);
}

export async function deleteAnnouncementById(id) {
  const result = await pool.query("DELETE FROM announcements WHERE id = $1", [id]);
  return result.rowCount > 0;
}