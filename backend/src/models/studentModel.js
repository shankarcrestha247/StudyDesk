import pool from "../config/db.js";

// What the admin sees about each student .
const STUDENT_COLUMNS = `
u.id, u.name, u.email, u.avatar_url, u.is_active, u.created_at,
(SELECT COUNT(*) FROM topic_progress p JOIN topics t ON t.id = p.topic_id
  JOIN enrollments e ON e.course_id = t.course_id AND e.user_id = u.id WHERE p.user_id = u.id)::int AS completed_topics,
(SELECT COUNT(*) FROM topics t JOIN enrollments e ON e.course_id = t.course_id WHERE e.user_id = u.id)::int AS enrolled_topics
`;

//  An empty search returns everyone.
export async function findStudents(search) {
  const result = await pool.query(
    `SELECT ${STUDENT_COLUMNS}
     FROM users u
     WHERE u.role = 'student' AND ($1::text = '' OR u.name ILIKE $2 OR u.email ILIKE $2)
     ORDER BY u.created_at DESC, u.id DESC`,
    [search, `%${search}%`],
  );
  return result.rows;
}

export async function getStudentSummary() {
  const result = await pool.query(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE is_active)::int AS active,
      COUNT(*) FILTER (WHERE NOT is_active)::int AS disabled,
      (SELECT COUNT(*) FROM topics)::int AS total_topics
    FROM users
    WHERE role = 'student'
  `);
  return result.rows[0];
}

// Only students can be changed, so an admin can never be disabled.
export async function setStudentActive(id, active) {
  const result = await pool.query(
    "UPDATE users SET is_active = $1 WHERE id = $2 AND role = 'student' RETURNING id",
    [active, id],
  );
  if (result.rowCount === 0) return undefined;

  const student = await pool.query(`SELECT ${STUDENT_COLUMNS} FROM users u WHERE u.id = $1`, [id]);
  return student.rows[0];
}
