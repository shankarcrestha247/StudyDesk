import { api } from "./client";

// Admin only
export const getStudents = (search = "") =>
  api(`/admin/students?search=${encodeURIComponent(search)}`);

export const setStudentStatus = (id, active) =>
  api(`/admin/students/${id}/status`, { method: "PATCH", body: { active } });