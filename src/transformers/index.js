/**
 * @module transformers
 * @description Data transformation utilities for format conversion and normalization.
 *
 * This module provides:
 * - csvToJson: Convert CSV strings to JSON arrays with customizable delimiters
 * - normalizeData: Deep normalization of data structures with whitespace handling
 *                  and case transformations
 *
 * Transformers handle nested structures and provide flexible options for data cleanup.
 */

const { csvToJson } = require('./csvToJson');
const { normalizeData } = require('./normalize');

module.exports = {
  csvToJson,
  normalizeData
};
