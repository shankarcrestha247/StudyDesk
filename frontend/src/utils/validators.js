const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}
export function validateRegister({ name, email, password, confirmPassword, acceptTerms }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!acceptTerms) {
    errors.acceptTerms = "You must accept the Terms and Conditions.";
  }
  return errors;
}

export function validateAnnouncement({ title = "", body = "" } = {}) {
  const errors = {};
  const cleanTitle = typeof title === "string" ? title.trim() : "";
  const cleanBody = typeof body === "string" ? body.trim() : "";

  if (cleanTitle.length < 3 || cleanTitle.length > 150) {
    errors.title = "Title must be between 3 and 150 characters";
  }
  if (cleanBody.length < 3 || cleanBody.length > 2000) {
    errors.body = "Message must be between 3 and 2000 characters";
  }
  return errors;
}

export function validateProfile({ name }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.trim().length > 100) errors.name = "Name must be 100 characters or fewer.";
  return errors;
}

export function validatePasswordChange({ currentPassword, newPassword, confirmPassword }) {
  const errors = {};
  if (!currentPassword) errors.currentPassword = "Enter your current password.";
  if (newPassword.length < 8) errors.newPassword = "New password must be at least 8 characters.";
  else if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword))
    errors.newPassword = "New password must contain a letter and a number.";
  else if (newPassword === currentPassword)
    errors.newPassword = "New password must be different from the current one.";
  if (confirmPassword !== newPassword) errors.confirmPassword = "Passwords do not match.";
  return errors;
}

// Returns an error message, or "" when the file is fine.
export function validateImageFile(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return "Choose a JPG, PNG or WebP image.";
  }
  if (file.size > 2 * 1024 * 1024) return "The image must be 2 MB or smaller.";
  return "";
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
// Returns an error message, or "" when the file is fine.
export function validatePdfFile(file) {
  if (file.type !== "application/pdf") return "Choose a PDF file.";
  if (file.size > 10 * 1024 * 1024) return "The PDF must be 10 MB or smaller.";
  return "";
}