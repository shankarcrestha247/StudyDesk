// Returns an error message, or null when the data is valid.
export function validateAnnouncement(data = {}) {
  const { title, body } = data;
  if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 150) {
    return "Title must be between 3 and 150 characters";
  }
  if (typeof body !== "string" || body.trim().length < 3 || body.trim().length > 2000) {
    return "Message must be between 3 and 2000 characters";
  }
  return null;
}