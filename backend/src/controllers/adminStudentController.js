import { AppError } from "../utils/AppError.js";
import { findStudents, getStudentSummary, setStudentActive } from "../models/studentModel.js";

export async function getStudents(req, res) {
  const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";
  const students = await findStudents(search);
  const summary = await getStudentSummary();
  res.json({ students, summary });
}

// UPDATE - disable or enable one student.
export async function updateStudentStatus(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid student id", 400);
  }
  if (typeof req.body?.active !== "boolean") {
    throw new AppError('Send {"active": true} or {"active": false}', 400);
  }

  const student = await setStudentActive(id, req.body.active);
  if (!student) {
    throw new AppError("Student not found", 404);
  }
  const message = req.body.active ? "Student account enabled" : "Student account disabled";
  res.json({ message, student });
}