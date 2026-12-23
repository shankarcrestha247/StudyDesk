import { api } from "./client";

export const updateProfile = (data) => api("/profile", { method: "PUT", body: data });
export const changePassword = (data) => api("/profile/password", { method: "PUT", body: data });
export const removeAvatar = () => api("/profile/avatar", { method: "DELETE" });

export function uploadAvatar(file) {
  const form = new FormData();
  form.append("avatar", file); // the backend expects the field name "avatar"
  return api("/profile/avatar", { method: "POST", body: form });
}