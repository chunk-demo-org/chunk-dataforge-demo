/**
 * Validates a date string in various international formats and normalizes to ISO format.
 *
 * Supported date formats:
 * - ISO format: "YYYY-MM-DD" (e.g., "2024-03-15")
 * - US format: "MM/DD/YYYY" (e.g., "03/15/2024")
 * - European format: "DD.MM.YYYY" (e.g., "15.03.2024")
 *
 * Validation rules:
 * - Validates month is between 1-12
 * - Validates day is appropriate for the given month
 * - Note: Does not account for leap years in February (always uses 28 days)
 * - Normalizes all valid dates to ISO format (YYYY-MM-DD)
 *
 * @param {string} dateStr - The date string to validate in one of the supported formats
 * @returns {Object} Validation result object
 * @returns {boolean} return.valid - Whether the date is valid
 * @returns {string} [return.value] - Normalized ISO date string (YYYY-MM-DD) if valid
 * @returns {Date} [return.parsed] - JavaScript Date object if valid
 * @returns {string} [return.error] - Error message if validation fails
 *
 * @example
 * // ISO format
 * validateDate('2024-03-15')
 * // Returns: { valid: true, value: '2024-03-15', parsed: Date }
 *
 * @example
 * // US format
 * validateDate('03/15/2024')
 * // Returns: { valid: true, value: '2024-03-15', parsed: Date }
 *
 * @example
 * // European format
 * validateDate('15.03.2024')
 * // Returns: { valid: true, value: '2024-03-15', parsed: Date }
 *
 * @example
 * // Invalid month
 * validateDate('2024-13-01')
 * // Returns: { valid: false, error: 'Invalid month' }
 *
 * @example
 * // Invalid day for month
 * validateDate('2024-02-30')
 * // Returns: { valid: false, error: 'Invalid day for the given month' }
 */
function validateDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') {
    return {
      valid: false,
      error: 'Date is required'
    };
  }

  const trimmed = dateStr.trim();

  if (trimmed.length === 0) {
    return {
      valid: false,
      error: 'Date is required'
    };
  }

  let year, month, day;

  // Try ISO format: YYYY-MM-DD
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    year = parseInt(isoMatch[1], 10);
    month = parseInt(isoMatch[2], 10);
    day = parseInt(isoMatch[3], 10);
  }

  // Try US format: MM/DD/YYYY
  if (!year) {
    const usMatch = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (usMatch) {
      month = parseInt(usMatch[1], 10);
      day = parseInt(usMatch[2], 10);
      year = parseInt(usMatch[3], 10);
    }
  }

  // Try European format: DD.MM.YYYY
  if (!year) {
    const euMatch = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (euMatch) {
      day = parseInt(euMatch[1], 10);
      month = parseInt(euMatch[2], 10);
      year = parseInt(euMatch[3], 10);
    }
  }

  if (!year) {
    return {
      valid: false,
      error: 'Invalid date format'
    };
  }

  // Validate month
  if (month < 1 || month > 12) {
    return {
      valid: false,
      error: 'Invalid month'
    };
  }

  // Validate day based on month
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const maxDay = daysInMonth[month - 1];

  if (day < 1 || day > maxDay) {
    return {
      valid: false,
      error: 'Invalid day for the given month'
    };
  }

  // Create normalized ISO string
  const isoString = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const parsed = new Date(year, month - 1, day);

  return {
    valid: true,
    value: isoString,
    parsed: parsed
  };
}

module.exports = { validateDate };
