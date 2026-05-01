/**
 * Validates a US phone number and formats it to standard format.
 *
 * The function accepts various phone number formats including:
 * - Plain 10 digits: "1234567890"
 * - With dashes: "123-456-7890"
 * - With parentheses: "(123) 456-7890"
 * - With spaces: "123 456 7890"
 * - Mixed formatting: "123.456.7890"
 *
 * Validation rules:
 * - Must contain exactly 10 digits
 * - Only allows formatting characters: digits, spaces, dashes, parentheses, dots
 * - Extracts digits and validates count
 *
 * @param {string} phone - The phone number string to validate
 * @returns {Object} Validation result object
 * @returns {boolean} return.valid - Whether the phone number is valid
 * @returns {string} [return.value] - 10-digit phone number string if valid
 * @returns {string} [return.formatted] - Phone number in (XXX) XXX-XXXX format if valid
 * @returns {string} [return.error] - Error message if validation fails
 *
 * @example
 * // Valid phone number
 * validatePhone('1234567890')
 * // Returns: { valid: true, value: '1234567890', formatted: '(123) 456-7890' }
 *
 * @example
 * // Phone with formatting
 * validatePhone('(123) 456-7890')
 * // Returns: { valid: true, value: '1234567890', formatted: '(123) 456-7890' }
 *
 * @example
 * // Invalid - wrong length
 * validatePhone('12345')
 * // Returns: { valid: false, error: 'Phone number must be 10 digits' }
 *
 * @example
 * // Invalid - contains letters
 * validatePhone('123-ABC-7890')
 * // Returns: { valid: false, error: 'Phone number contains invalid characters' }
 */
function validatePhone(phone) {
  if (!phone || typeof phone !== 'string') {
    return {
      valid: false,
      error: 'Phone number is required'
    };
  }

  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');

  if (digits.length === 0) {
    return {
      valid: false,
      error: 'Phone number is required'
    };
  }

  if (digits.length !== 10) {
    return {
      valid: false,
      error: 'Phone number must be 10 digits'
    };
  }

  // Check if original had non-numeric characters that aren't formatting
  const allowedChars = phone.replace(/[\d\s\-().]/g, '');
  if (allowedChars.length > 0) {
    return {
      valid: false,
      error: 'Phone number contains invalid characters'
    };
  }

  const areaCode = digits.substring(0, 3);
  const exchange = digits.substring(3, 6);
  const subscriber = digits.substring(6, 10);

  return {
    valid: true,
    value: digits,
    formatted: `(${areaCode}) ${exchange}-${subscriber}`
  };
}

module.exports = { validatePhone };
