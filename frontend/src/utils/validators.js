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
