/**
 * Validates an email address against standard email format rules.
 *
 * The function performs the following validation steps:
 * - Checks that email is provided and is a string
 * - Trims whitespace and converts to lowercase
 * - Validates against a basic email regex pattern
 *
 * @param {string} email - The email address to validate
 * @returns {Object} Validation result object
 * @returns {boolean} return.valid - Whether the email is valid
 * @returns {string} [return.value] - Normalized email (trimmed and lowercase) if valid
 * @returns {string} [return.error] - Error message if validation fails
 *
 * @example
 * // Valid email
 * validateEmail('user@example.com')
 * // Returns: { valid: true, value: 'user@example.com' }
 *
 * @example
 * // Invalid format
 * validateEmail('not-an-email')
 * // Returns: { valid: false, error: 'Invalid email format' }
 *
 * @example
 * // Email with whitespace and mixed case
 * validateEmail('  User@Example.COM  ')
 * // Returns: { valid: true, value: 'user@example.com' }
 */
function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return {
      valid: false,
      error: 'Email is required'
    };
  }

  const normalized = email.trim().toLowerCase();

  if (normalized.length === 0) {
    return {
      valid: false,
      error: 'Email is required'
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalized)) {
    return {
      valid: false,
      error: 'Invalid email format'
    };
  }

  return {
    valid: true,
    value: normalized
  };
}

module.exports = { validateEmail };
