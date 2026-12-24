// Returns an error message, or null when the data is valid.
export function validateTopic(data = {}) {
  const { title, summary, content } = data;
  if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 150) {
    return "Title must be between 3 and 150 characters";
  }
  if (typeof summary !== "string" || summary.trim().length < 10 || summary.trim().length > 300) {
    return "Summary must be between 10 and 300 characters";
  }
  if (typeof content !== "string" || content.trim().length < 20 || content.trim().length > 20000) {
    return "Content must be between 20 and 20000 characters";
  }
  return null;
}