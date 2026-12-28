import { api } from "./client";

export function getTopics() {
  return api("/topics");
}

export function getTopic(id) {
  return api(`/topics/${id}`);
}

export function createTopic(details) {
  return api("/topics", { method: "POST", body: details });
}

export function updateTopic(id, details) {
  return api(`/topics/${id}`, { method: "PUT", body: details });
}

export function deleteTopic(id) {
  return api(`/topics/${id}`, { method: "DELETE" });
}

export function completeTopic(id) {
  return api(`/topics/${id}/complete`, { method: "POST" });
}

export function uncompleteTopic(id) {
  return api(`/topics/${id}/complete`, { method: "DELETE" });
}

export function favouriteTopic(id) {
  return api(`/topics/${id}/favourite`, { method: "POST" });
}

export function unfavouriteTopic(id) {
  return api(`/topics/${id}/favourite`, { method: "DELETE" });
}

export function validateTopic({ title, summary, content }) {
  const errors = {};
  if (title.trim().length < 3) errors.title = "Title must be at least 3 characters.";
  else if (title.trim().length > 150) errors.title = "Title must be 150 characters or fewer.";
  if (summary.trim().length < 10) errors.summary = "Summary must be at least 10 characters.";
  else if (summary.trim().length > 300) errors.summary = "Summary must be 300 characters or fewer.";
  if (content.trim().length < 20) errors.content = "Content must be at least 20 characters.";
  else if (content.trim().length > 20000) errors.content = "Content must be 20000 characters or fewer.";
  return errors;
}
// Files (admin)
export function uploadCover(id, file) {
  const form = new FormData();
  form.append("cover", file); // the backend expects the field name "cover"
  return api(`/topics/${id}/cover`, { method: "POST", body: form });
}
export const removeCover = (id) => api(`/topics/${id}/cover`, { method: "DELETE" });

export function uploadMaterial(id, file) {
  const form = new FormData();
  form.append("material", file); // the backend expects the field name "material"
  return api(`/topics/${id}/material`, { method: "POST", body: form });
}
export const removeMaterial = (id) => api(`/topics/${id}/material`, { method: "DELETE" });
