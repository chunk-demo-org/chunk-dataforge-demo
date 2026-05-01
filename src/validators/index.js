/**
 * @module validators
 * @description Collection of validation functions for common data types.
 *
 * This module provides validation utilities for:
 * - Email addresses (basic format validation)
 * - US phone numbers (10-digit with formatting support)
 * - Dates (ISO, US, and European formats)
 * - Currency values (USD with formatting)
 *
 * All validators return objects with { valid, value/formatted, error } structure.
 */

const { validateEmail } = require('./email');
const { validatePhone } = require('./phone');
const { validateDate } = require('./date');
const { validateCurrency } = require('./currency');

module.exports = {
  validateEmail,
  validatePhone,
  validateDate,
  validateCurrency
};
