import { api } from "./client";

export const getCourses = () => api("/courses");
export const getCourse = (id) => api(`/courses/${id}`);
export const createCourse = (details) => api("/courses", { method: "POST", body: details });
export const updateCourse = (id, details) => api(`/courses/${id}`, { method: "PUT", body: details });
export const deleteCourse = (id) => api(`/courses/${id}`, { method: "DELETE" });
export const enrollCourse = (id) => api(`/courses/${id}/enroll`, { method: "POST" });
export const unenrollCourse = (id) => api(`/courses/${id}/enroll`, { method: "DELETE" });
export const favouriteCourse = (id) => api(`/courses/${id}/favourite`, { method: "POST" });
export const unfavouriteCourse = (id) => api(`/courses/${id}/favourite`, { method: "DELETE" });
