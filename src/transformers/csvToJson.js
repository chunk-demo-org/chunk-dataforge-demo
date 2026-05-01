/**
 * Converts a CSV (Comma-Separated Values) string into an array of JSON objects.
 *
 * The function parses CSV data by:
 * - Using the first row as header names (object keys)
 * - Converting each subsequent row into an object
 * - Mapping values to their corresponding headers
 * - Skipping empty lines
 *
 * Features:
 * - Customizable delimiter (default: comma)
 * - Automatic header detection from first row
 * - Whitespace trimming on headers and values
 * - Empty line handling
 *
 * Limitations:
 * - Does not handle quoted fields with embedded delimiters
 * - Does not handle multi-line field values
 * - Does not handle escape characters
 *
 * @param {string} csv - The CSV string to convert
 * @param {Object} [options={}] - Conversion options
 * @param {string} [options.delimiter=','] - Field delimiter character
 * @returns {Array<Object>} Array of objects where each object represents a row
 *                          with headers as keys and row values as values
 *
 * @throws {Error} If csv is null or undefined
 * @throws {Error} If csv is not a string
 *
 * @example
 * // Basic CSV conversion
 * const csv = 'name,age,city\nJohn,30,NYC\nJane,25,LA';
 * const result = csvToJson(csv);
 * // Returns: [
 * //   { name: 'John', age: '30', city: 'NYC' },
 * //   { name: 'Jane', age: '25', city: 'LA' }
 * // ]
 *
 * @example
 * // Custom delimiter (tab-separated)
 * const tsv = 'name\tage\tJohn\t30';
 * const result = csvToJson(tsv, { delimiter: '\t' });
 * // Returns: [{ name: 'John', age: '30' }]
 *
 * @example
 * // Empty or whitespace-only CSV
 * csvToJson('   ')
 * // Returns: []
 *
 * @example
 * // CSV with only headers
 * csvToJson('name,age,city')
 * // Returns: []
 *
 * @example
 * // CSV with empty lines (skipped)
 * const csv = 'name,age\nJohn,30\n\nJane,25';
 * const result = csvToJson(csv);
 * // Returns: [{ name: 'John', age: '30' }, { name: 'Jane', age: '25' }]
 */
function csvToJson(csv, options = {}) {
  if (csv === null || csv === undefined) {
    throw new Error('CSV input is required');
  }

  if (typeof csv !== 'string') {
    throw new Error('CSV input must be a string');
  }

  const delimiter = options.delimiter || ',';

  const trimmedCsv = csv.trim();
  if (trimmedCsv.length === 0) {
    return [];
  }

  const lines = trimmedCsv.split('\n');

  if (lines.length === 0) {
    return [];
  }

  // Parse headers
  const headers = lines[0].split(delimiter).map(h => h.trim());

  if (lines.length === 1) {
    return [];
  }

  // Parse data rows
  const result = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().length === 0) {
      continue;
    }

    const values = line.split(delimiter);
    const obj = {};

    for (let j = 0; j < headers.length; j++) {
      const header = headers[j];
      const value = values[j] !== undefined ? values[j].trim() : '';
      obj[header] = value;
    }

    result.push(obj);
  }

  return result;
}

module.exports = { csvToJson };
