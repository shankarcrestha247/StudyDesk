// One function for every call to the backend.
// Usage: const data = await api("/auth/me");
//        const data = await api("/auth/login", 
// { method: "POST", body: { email, password } });
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async function api(path, { method = "GET", body } = {}) {
  const isFormData = body instanceof FormData;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      credentials: "include", // sends the login cookie
      // For file uploads the browser sets the correct header by itself.
      headers: body && !isFormData ? { "Content-Type": "application/json" } : undefined,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || data.error || "Something went wrong.");
  return data;
}