/**
 * Input validation for login API endpoint
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLoginInput(email, password) {
  if (!email || !password) {
    return { valid: false, status: 400, error: 'Email and password are required' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { valid: false, status: 400, error: 'Invalid email format' };
  }
  if (password.length < 8) {
    return { valid: false, status: 400, error: 'Password must be at least 8 characters' };
  }
  return { valid: true };
}

module.exports = { validateLoginInput };
