/**
 * @module data-processing-library
 * @description A comprehensive data processing library for validation, transformation, and export.
 *
 * This library provides four main categories of utilities:
 *
 * **Validators** - Validate common data types with detailed error messages:
 * - validateEmail: Email address validation with normalization
 * - validatePhone: US phone number validation with formatting
 * - validateDate: Multi-format date validation (ISO, US, European)
 * - validateCurrency: Currency validation with dollar formatting
 *
 * **Transformers** - Transform and normalize data:
 * - csvToJson: Convert CSV strings to JSON arrays
 * - normalizeData: Deep normalization with whitespace and case handling
 *
 * **Processors** - Process data in batches or pipelines:
 * - processBatch: Batch processing with error handling and progress tracking
 * - createPipeline: Fluent pipeline builder for multi-step transformations
 *
 * **Exporters** - Export data in various JSON formats:
 * - exportToJson: JSON export with metadata and filtering
 * - exportToJsonLines: JSON Lines (JSONL) format export
 * - parseJsonSafely: Safe JSON parsing without throwing exceptions
 *
 * @example
 * // Import the library
 * const lib = require('data-processing-library');
 *
 * // Validate and transform data
 * const emailResult = lib.validateEmail('user@example.com');
 * const jsonData = lib.csvToJson('name,age\nJohn,30');
 *
 * // Process in pipeline
 * const pipeline = lib.createPipeline()
 *   .addStep('normalize', lib.normalizeData)
 *   .addStep('export', lib.exportToJson);
 *
 * const result = await pipeline.execute(data);
 */

const validators = require('./validators');
const transformers = require('./transformers');
const processors = require('./processors');
const exporters = require('./exporters');

module.exports = {
  // Validators
  validateEmail: validators.validateEmail,
  validatePhone: validators.validatePhone,
  validateDate: validators.validateDate,
  validateCurrency: validators.validateCurrency,

  // Transformers
  csvToJson: transformers.csvToJson,
  normalizeData: transformers.normalizeData,

  // Processors
  processBatch: processors.processBatch,
  createPipeline: processors.createPipeline,

  // Exporters
  exportToJson: exporters.exportToJson,
  exportToJsonLines: exporters.exportToJsonLines,
  parseJsonSafely: exporters.parseJsonSafely
};
