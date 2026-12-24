export function validateProfile(data = {}) {
  const { name } = data;
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    return "Name must be between 2 and 100 characters";
  }
  return null;
}

export function validatePasswordChange(data = {}) {
  const { currentPassword, newPassword } = data;
  if (typeof currentPassword !== "string" || !currentPassword) {
    return "Enter your current password";
  }
  if (typeof newPassword !== "string" || newPassword.length < 8) {
    return "New password must be at least 8 characters";
  }
  if (newPassword.length > 72) {
    return "New password must be 72 characters or fewer";
  }
  if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
    return "New password must contain a letter and a number";
  }
  if (newPassword === currentPassword) {
    return "New password must be different from the current one";
  }
  return null;
}