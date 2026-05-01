/**
 * Exports data to JSON format with various formatting and filtering options.
 *
 * The function wraps the data in an output object and optionally includes metadata.
 * Empty values can be filtered out, and output can be prettified with indentation.
 *
 * @param {*} data - The data to export (any JSON-serializable type)
 * @param {Object} [options={}] - Export options
 * @param {boolean} [options.pretty=true] - Whether to format JSON with indentation (2 spaces)
 * @param {boolean} [options.includeMetadata=false] - Whether to include export metadata
 *                                                     (timestamp, record count, format)
 * @param {boolean} [options.filterEmpty=false] - Whether to filter out empty/null values
 *                                                 For arrays: removes null, undefined, empty objects
 *                                                 For objects: removes null, undefined, empty string values
 * @returns {string} JSON string representation of the data
 *
 * @throws {Error} If data is null or undefined
 *
 * @example
 * // Basic export with pretty printing
 * const result = exportToJson({ name: 'John', age: 30 });
 * // Returns: '{
 * //   "data": {
 * //     "name": "John",
 * //     "age": 30
 * //   }
 * // }'
 *
 * @example
 * // With metadata
 * const result = exportToJson([1, 2, 3], { includeMetadata: true });
 * // Returns JSON with structure:
 * // {
 * //   "data": [1, 2, 3],
 * //   "metadata": {
 * //     "exportedAt": "2024-03-15T10:30:00.000Z",
 * //     "recordCount": 3,
 * //     "format": "json"
 * //   }
 * // }
 *
 * @example
 * // Filter empty values from array
 * const result = exportToJson([1, null, 2, {}, 3], { filterEmpty: true });
 * // Returns: '{ "data": [1, 2, 3] }'
 *
 * @example
 * // Compact output (no pretty printing)
 * const result = exportToJson({ a: 1 }, { pretty: false });
 * // Returns: '{"data":{"a":1}}'
 */
function exportToJson(data, options = {}) {
  if (data === null || data === undefined) {
    throw new Error('Data is required for export');
  }

  const pretty = options.pretty !== false;
  const includeMetadata = options.includeMetadata || false;
  const filterEmpty = options.filterEmpty || false;

  let processedData = data;

  if (filterEmpty && Array.isArray(data)) {
    processedData = data.filter(item => {
      if (item === null || item === undefined) return false;
      if (typeof item === 'object' && Object.keys(item).length === 0) return false;
      return true;
    });
  }

  if (filterEmpty && typeof data === 'object' && !Array.isArray(data)) {
    processedData = {};
    for (const key in data) {
      if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
        processedData[key] = data[key];
      }
    }
  }

  const output = {
    data: processedData
  };

  if (includeMetadata) {
    output.metadata = {
      exportedAt: new Date().toISOString(),
      recordCount: Array.isArray(processedData) ? processedData.length : 1,
      format: 'json'
    };
  }

  if (pretty) {
    return JSON.stringify(output, null, 2);
  }

  return JSON.stringify(output);
}

/**
 * Exports an array of data to JSON Lines format (JSONL/NDJSON).
 *
 * JSON Lines format (also called newline-delimited JSON) writes each array element
 * as a separate JSON object on its own line. This format is useful for:
 * - Streaming large datasets
 * - Log files
 * - Processing data line-by-line
 * - Appending to files without re-parsing
 *
 * @param {Array} data - Array of items to export (each item will be one line)
 * @returns {string} JSON Lines formatted string with one JSON object per line
 *
 * @throws {Error} If data is not an array
 *
 * @example
 * // Basic JSON Lines export
 * const data = [
 *   { id: 1, name: 'John' },
 *   { id: 2, name: 'Jane' }
 * ];
 * const result = exportToJsonLines(data);
 * // Returns:
 * // '{"id":1,"name":"John"}
 * // {"id":2,"name":"Jane"}'
 *
 * @example
 * // Empty array
 * exportToJsonLines([])
 * // Returns: ''
 */
function exportToJsonLines(data) {
  if (!Array.isArray(data)) {
    throw new Error('Data must be an array for JSON Lines export');
  }

  return data.map(item => JSON.stringify(item)).join('\n');
}

/**
 * Safely parses a JSON string with error handling, returning a result object instead of throwing.
 *
 * This function wraps JSON.parse in a try-catch block and returns a structured result
 * indicating success or failure. This is useful for handling user input or untrusted data
 * where JSON parsing might fail.
 *
 * @param {string} jsonString - The JSON string to parse
 * @returns {Object} Parse result object
 * @returns {boolean} return.success - Whether parsing succeeded
 * @returns {*} [return.data] - Parsed data if successful
 * @returns {string} [return.error] - Error message if parsing failed
 *
 * @throws {Error} If input is not a string
 *
 * @example
 * // Valid JSON
 * const result = parseJsonSafely('{"name":"John"}');
 * // Returns: { success: true, data: { name: 'John' } }
 *
 * @example
 * // Invalid JSON
 * const result = parseJsonSafely('{invalid}');
 * // Returns: { success: false, error: 'Unexpected token i in JSON at position 1' }
 *
 * @example
 * // Using the result
 * const result = parseJsonSafely(userInput);
 * if (result.success) {
 *   console.log('Parsed data:', result.data);
 * } else {
 *   console.error('Parse error:', result.error);
 * }
 */
function parseJsonSafely(jsonString) {
  if (typeof jsonString !== 'string') {
    throw new Error('Input must be a string');
  }

  try {
    return { success: true, data: JSON.parse(jsonString) };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

module.exports = {
  exportToJson,
  exportToJsonLines,
  parseJsonSafely
};
