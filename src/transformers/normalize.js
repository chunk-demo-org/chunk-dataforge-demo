/**
 * Recursively normalizes data by trimming strings, collapsing whitespace, and applying case transformations.
 *
 * The function processes data structures recursively:
 * - Arrays: Normalizes each element
 * - Objects: Normalizes each property value and applies field-specific transformations
 * - Strings: Trims whitespace, collapses multiple spaces to single space, applies case transforms
 * - Primitives: Returns as-is
 * - null/undefined: Preserved as-is
 *
 * Features:
 * - Deep recursive normalization of nested structures
 * - Field-specific case transformations (lowercase/uppercase)
 * - Nested field path support (e.g., 'user.email' for nested objects)
 * - Whitespace normalization (trim + collapse multiple spaces)
 *
 * @param {*} data - The data to normalize (any type)
 * @param {Object} [options={}] - Normalization options
 * @param {Array<string>} [options.lowercase=[]] - Array of field names to convert to lowercase
 *                                                  Supports nested paths like 'user.email'
 * @param {Array<string>} [options.uppercase=[]] - Array of field names to convert to UPPERCASE
 *                                                  Supports nested paths like 'user.name'
 * @returns {*} Normalized data with same structure as input
 *
 * @example
 * // Basic string normalization
 * normalizeData('  Hello   World  ')
 * // Returns: 'Hello World'
 *
 * @example
 * // Object normalization with case transforms
 * const data = {
 *   email: '  USER@EXAMPLE.COM  ',
 *   name: '  john doe  ',
 *   code: '  abc123  '
 * };
 * const result = normalizeData(data, {
 *   lowercase: ['email'],
 *   uppercase: ['code']
 * });
 * // Returns: {
 * //   email: 'user@example.com',
 * //   name: 'john doe',
 * //   code: 'ABC123'
 * // }
 *
 * @example
 * // Array normalization
 * normalizeData(['  item1  ', '  item2  '])
 * // Returns: ['item1', 'item2']
 *
 * @example
 * // Nested object normalization
 * const data = {
 *   user: {
 *     email: '  ADMIN@SITE.COM  ',
 *     profile: { bio: '  Hello   there  ' }
 *   }
 * };
 * const result = normalizeData(data, {
 *   lowercase: ['user.email']
 * });
 * // Returns: {
 * //   user: {
 * //     email: 'admin@site.com',
 * //     profile: { bio: 'Hello there' }
 * //   }
 * // }
 *
 * @example
 * // Preserving null and undefined
 * normalizeData({ a: null, b: undefined, c: '  text  ' })
 * // Returns: { a: null, b: undefined, c: 'text' }
 */
function normalizeData(data, options = {}) {
  if (data === null) {
    return null;
  }

  if (data === undefined) {
    return undefined;
  }

  const lowercase = options.lowercase || [];
  const uppercase = options.uppercase || [];

  // Handle arrays
  if (Array.isArray(data)) {
    const result = [];
    for (let i = 0; i < data.length; i++) {
      result.push(normalizeData(data[i], options));
    }
    return result;
  }

  // Handle objects
  if (typeof data === 'object') {
    const result = {};
    const keys = Object.keys(data);

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      let value = data[key];

      // Recursively normalize nested objects
      if (typeof value === 'object' && value !== null) {
        // Pass nested options
        const nestedOptions = {
          lowercase: lowercase.filter(f => f.startsWith(key + '.')).map(f => f.substring(key.length + 1)),
          uppercase: uppercase.filter(f => f.startsWith(key + '.')).map(f => f.substring(key.length + 1))
        };
        value = normalizeData(value, nestedOptions);
      } else if (typeof value === 'string') {
        // Trim and normalize whitespace
        value = value.trim().replace(/\s+/g, ' ');

        // Apply case transformations
        if (lowercase.includes(key)) {
          value = value.toLowerCase();
        }
        if (uppercase.includes(key)) {
          value = value.toUpperCase();
        }
      }

      result[key] = value;
    }

    return result;
  }

  // Return primitives as-is
  return data;
}

module.exports = { normalizeData };
