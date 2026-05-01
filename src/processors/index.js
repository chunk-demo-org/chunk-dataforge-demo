/**
 * @module processors
 * @description Data processing utilities for batch operations and pipelines.
 *
 * This module provides:
 * - processBatch: Process arrays of items with error handling and progress tracking
 * - createPipeline: Build fluent multi-step data transformation pipelines
 *
 * Both processors support async/sync functions and provide detailed execution results.
 */

const { processBatch } = require('./batch');
const { createPipeline } = require('./pipeline');

module.exports = {
  processBatch,
  createPipeline
};
