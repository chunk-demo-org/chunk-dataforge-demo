/**
 * @module exporters
 * @description Data export utilities for JSON formatting and parsing.
 *
 * This module provides:
 * - exportToJson: Export data to formatted JSON with metadata and filtering options
 * - exportToJsonLines: Export arrays to JSON Lines (JSONL/NDJSON) format
 * - parseJsonSafely: Safe JSON parsing with error handling (no exceptions thrown)
 *
 * All exporters handle edge cases and provide flexible formatting options.
 */

const { exportToJson, exportToJsonLines, parseJsonSafely } = require('./jsonExporter');

module.exports = {
  exportToJson,
  exportToJsonLines,
  parseJsonSafely
};
