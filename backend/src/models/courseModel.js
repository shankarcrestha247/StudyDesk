import pool from "../config/db.js";

const COURSE_SELECT = `
  c.id, c.title, c.description, c.level, c.video_url, c.resources, c.created_at,
  (SELECT COUNT(*) FROM topics t WHERE t.course_id = c.id)::int AS lesson_count,
  EXISTS (SELECT 1 FROM enrollments e WHERE e.course_id = c.id AND e.user_id = $1) AS enrolled,
  EXISTS (SELECT 1 FROM course_favourites cf WHERE cf.course_id = c.id AND cf.user_id = $1) AS favourite,
  (SELECT COUNT(*) FROM topic_progress p JOIN topics t ON t.id = p.topic_id
    WHERE t.course_id = c.id AND p.user_id = $1)::int AS completed_lessons
`;

export async function listCourses(userId) {
  const result = await pool.query(
    `SELECT ${COURSE_SELECT} FROM courses c
     ORDER BY c.created_at DESC, c.id DESC`,
    [userId],
  );
  return result.rows.map((course) => ({
    ...course,
    completed: Number(course.lesson_count) > 0 && Number(course.completed_lessons) === Number(course.lesson_count),
    percent: Number(course.lesson_count) ? Math.round((Number(course.completed_lessons) / Number(course.lesson_count)) * 100) : 0,
  }));
}

export async function findCourse(id, userId) {
  const result = await pool.query(
    `SELECT ${COURSE_SELECT} FROM courses c WHERE c.id = $2`,
    [userId, id],
  );
  if (!result.rows[0]) return undefined;
  const course = result.rows[0];
  const lessons = await pool.query(
    `SELECT t.id, t.course_id, t.lesson_order, t.title, t.summary, t.created_at,
       t.cover_url, t.file_url, t.file_name,
       GREATEST(1, CEIL(char_length(t.content) / 1000.0))::int AS read_minutes,
       (p.user_id IS NOT NULL) AS completed,
       (f.user_id IS NOT NULL) AS favourite
     FROM topics t
     LEFT JOIN topic_progress p ON p.topic_id = t.id AND p.user_id = $1
     LEFT JOIN topic_favourites f ON f.topic_id = t.id AND f.user_id = $1
     WHERE t.course_id = $2 ORDER BY t.lesson_order, t.id`,
    [userId, id],
  );
  return {
    ...course,
    completed: Number(course.lesson_count) > 0 && Number(course.completed_lessons) === Number(course.lesson_count),
    percent: Number(course.lesson_count) ? Math.round((Number(course.completed_lessons) / Number(course.lesson_count)) * 100) : 0,
    lessons: lessons.rows,
  };
}

export async function insertCourse({ title, description, level, videoUrl, resources, adminId }) {
  const result = await pool.query(
    `INSERT INTO courses (title, description, level, video_url, resources, admin_id)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6) RETURNING id`,
    [title, description, level, videoUrl || null, JSON.stringify(resources || []), adminId],
  );
  return result.rows[0].id;
}

export async function updateCourse(id, { title, description, level, videoUrl, resources }) {
  const result = await pool.query(
    `UPDATE courses
     SET title = $1, description = $2, level = $3, video_url = $4, resources = $5::jsonb, updated_at = NOW()
     WHERE id = $6 RETURNING id`,
    [title, description, level, videoUrl || null, JSON.stringify(resources || []), id],
  );
  return result.rowCount > 0;
}

export async function deleteCourse(id) {
  const result = await pool.query("DELETE FROM courses WHERE id = $1", [id]);
  return result.rowCount > 0;
}

export async function enroll(userId, courseId) {
  await pool.query("INSERT INTO enrollments (user_id, course_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userId, courseId]);
}

export async function unenroll(userId, courseId) {
  await pool.query("DELETE FROM enrollments WHERE user_id = $1 AND course_id = $2", [userId, courseId]);
}

export async function isEnrolled(userId, courseId) {
  const result = await pool.query("SELECT 1 FROM enrollments WHERE user_id = $1 AND course_id = $2", [userId, courseId]);
  return result.rowCount > 0;
}

export async function courseExists(courseId) {
  const result = await pool.query("SELECT 1 FROM courses WHERE id = $1", [courseId]);
  return result.rowCount > 0;
}

export async function addCourseFavourite(userId, courseId) {
  await pool.query("INSERT INTO course_favourites (user_id, course_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userId, courseId]);
}

export async function removeCourseFavourite(userId, courseId) {
  await pool.query("DELETE FROM course_favourites WHERE user_id = $1 AND course_id = $2", [userId, courseId]);
}
