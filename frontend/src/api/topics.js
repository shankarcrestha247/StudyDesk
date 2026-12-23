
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