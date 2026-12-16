import { api } from "./client";

export const getAnnouncements = () => api("/announcements");
export const createAnnouncement = (data) => api("/announcements", { method: "POST", body: data });
export const updateAnnouncement = (id, data) =>
  api(`/announcements/${id}`, { method: "PUT", body: data });
export const deleteAnnouncement = (id) => api(`/announcements/${id}`, { method: "DELETE" });