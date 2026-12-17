const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the backend's checks so users see problems before submitting.
// The backend still validates everything itself.
export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name";
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address";
  if (password.length < 6) errors.password = "Use at least 6 characters";
  if (confirmPassword !== password) errors.confirmPassword = "Passwords don't match";
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address";
  if (!password) errors.password = "Enter your password";
  return errors;
}
