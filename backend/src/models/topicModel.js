import pool from "../config/db.js";

export async function createTopicTables() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS topics (
id SERIAL PRIMARY KEY,
title VARCHAR(150) NOT NULL,
summary VARCHAR(300) NOT NULL,
content TEXT NOT NULL,
author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP
)
`);
  await pool.query("ALTER TABLE topics ADD COLUMN IF NOT EXISTS cover_url TEXT");
  await pool.query("ALTER TABLE topics ADD COLUMN IF NOT EXISTS file_url TEXT");
  await pool.query("ALTER TABLE topics ADD COLUMN IF NOT EXISTS file_name VARCHAR(100)");

  // One row = "this student has completed this topic"
  await pool.query(`
CREATE TABLE IF NOT EXISTS topic_progress (
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
completed_at TIMESTAMP NOT NULL DEFAULT NOW(),
PRIMARY KEY (user_id, topic_id)
)
`);
  // One row = "this student saved this topic as a favourite"
  await pool.query(`
CREATE TABLE IF NOT EXISTS topic_favourites (
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
PRIMARY KEY (user_id, topic_id)
)
`);
}

// $1 is always the id of the person asking, so every topic knows
// whether THIS person completed it or saved it as a favourite.
const TOPIC_COLUMNS = `
t.id, t.title, t.summary, t.created_at, t.updated_at,
t.cover_url, t.file_url, t.file_name,
GREATEST(1, CEIL(char_length(t.content) / 1000.0))::int AS read_minutes,
(p.user_id IS NOT NULL) AS completed,
(f.user_id IS NOT NULL) AS favourite
`;
const TOPIC_JOINS = `
FROM topics t
LEFT JOIN topic_progress p ON p.topic_id = t.id AND p.user_id = $1
LEFT JOIN topic_favourites f ON f.topic_id = t.id AND f.user_id = $1
`;

export async function findAllTopics(userId) {
  const result = await pool.query(
    `SELECT ${TOPIC_COLUMNS} ${TOPIC_JOINS} ORDER BY t.id ASC`,
    [userId],
  );
  return result.rows;
}

export async function findTopicById(id, userId) {
  const result = await pool.query(
    `SELECT ${TOPIC_COLUMNS}, t.content ${TOPIC_JOINS} WHERE t.id = $2`,
    [userId, id],
  );
  return result.rows[0];
}

export async function insertTopic(title, summary, content, authorId) {
  const result = await pool.query(
    "INSERT INTO topics (title, summary, content, author_id) VALUES ($1, $2, $3, $4) RETURNING id",
    [title, summary, content, authorId],
  );
  return findTopicById(result.rows[0].id, authorId);
}

export async function updateTopicById(id, title, summary, content, userId) {
  const result = await pool.query(
    "UPDATE topics SET title = $1, summary = $2, content = $3, updated_at = NOW() WHERE id = $4 RETURNING id",
    [title, summary, content, id],
  );
  if (result.rowCount === 0) return undefined;
  return findTopicById(id, userId);
}

export async function deleteTopicById(id) {
  const result = await pool.query("DELETE FROM topics WHERE id = $1", [id]);
  return result.rowCount > 0;
}

// -----Files-----
export async function setTopicCover(id, coverUrl) {
  await pool.query("UPDATE topics SET cover_url = $1 WHERE id = $2", [coverUrl, id]);
}

export async function setTopicMaterial(id, fileUrl, fileName) {
  await pool.query("UPDATE topics SET file_url = $1, file_name = $2 WHERE id = $3", [
    fileUrl,
    fileName,
    id,
  ]);
}

// -----Progress and Favourites-----
export async function countProgress(userId) {
  const result = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM topics)::int AS total,
       (SELECT COUNT(*) FROM topic_progress WHERE user_id = $1)::int AS completed`,
    [userId],
  );
  return result.rows[0];
}

export async function markCompleted(userId, topicId) {
  await pool.query(
    "INSERT INTO topic_progress (user_id, topic_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [userId, topicId],
  );
}

export async function unmarkCompleted(userId, topicId) {
  await pool.query("DELETE FROM topic_progress WHERE user_id = $1 AND topic_id = $2", [userId, topicId]);
}

export async function addFavourite(userId, topicId) {
  await pool.query(
    "INSERT INTO topic_favourites (user_id, topic_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [userId, topicId],
  );
}

export async function removeFavourite(userId, topicId) {
  await pool.query("DELETE FROM topic_favourites WHERE user_id = $1 AND topic_id = $2", [userId, topicId]);
}