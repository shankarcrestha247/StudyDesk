// Turns a stored path like "/uploads/avatars/img.png" into a full address
// on the backend, so an <img> can load it.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
const API_ORIGIN = new URL(API_URL, window.location.origin).origin; // http://localhost:8000

export function assetUrl(path) {
  return path ? `${API_ORIGIN}${path}` : null;
}