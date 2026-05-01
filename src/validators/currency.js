/**
 * Validates a currency value and formats it with proper dollar sign and decimal places.
 *
 * The function handles various currency input formats:
 * - With dollar sign: "$100.50"
 * - Without dollar sign: "100.50"
 * - With commas: "$1,000.00"
 * - Integers: "100"
 *
 * Validation rules:
 * - Does not accept negative values
 * - Removes dollar signs and commas before parsing
 * - Validates that the result is a valid number
 * - Formats output with dollar sign, commas (for values >= 1000), and 2 decimal places
 *
 * @param {string|number} value - The currency value to validate (string or number)
 * @returns {Object} Validation result object
 * @returns {boolean} return.valid - Whether the currency value is valid
 * @returns {number} [return.value] - Numeric value (float) if valid
 * @returns {string} [return.formatted] - Formatted currency string with $ and commas if valid
 * @returns {string} [return.error] - Error message if validation fails
 *
 * @example
 * // Valid currency
 * validateCurrency('$100.50')
 * // Returns: { valid: true, value: 100.5, formatted: '$100.50' }
 *
 * @example
 * // Large amount with commas
 * validateCurrency('1234.56')
 * // Returns: { valid: true, value: 1234.56, formatted: '$1,234.56' }
 *
 * @example
 * // Invalid - negative value
 * validateCurrency('-50')
 * // Returns: { valid: false, error: 'Negative values are not allowed' }
 *
 * @example
 * // Invalid - not a number
 * validateCurrency('abc')
 * // Returns: { valid: false, error: 'Invalid currency format' }
 */
function validateCurrency(value) {
  if (value === undefined || value === null) {
    return {
      valid: false,
      error: 'Currency value is required'
    };
  }

  const strValue = String(value).trim();

  if (strValue.length === 0) {
    return {
      valid: false,
      error: 'Currency value is required'
    };
  }

  // Remove dollar sign and commas
  let cleaned = strValue;
  if (cleaned.startsWith('$')) {
    cleaned = cleaned.substring(1);
  }
  cleaned = cleaned.replace(/,/g, '');

  // Check for negative values
  if (cleaned.startsWith('-')) {
    return {
      valid: false,
      error: 'Negative values are not allowed'
    };
  }

  // Parse the number
  const numValue = parseFloat(cleaned);

  if (isNaN(numValue)) {
    return {
      valid: false,
      error: 'Invalid currency format'
    };
  }

  // Format the output
  let formatted;
  if (numValue >= 1000) {
    const parts = numValue.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    formatted = '$' + parts.join('.');
  } else {
    formatted = '$' + numValue.toFixed(2);
  }

  return {
    valid: true,
    value: numValue,
    formatted: formatted
  };
}

module.exports = { validateCurrency };
