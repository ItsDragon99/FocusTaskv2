/**
 * @fileoverview Utility module providing regular expressions for validation.
 *
 * @module utils/regexUtils
 * @desc Defines reusable regular expressions for validating hex colors, URLs, emails, and SHA3 hashes.
 *
 * @constant {RegExp} HEX_COLOR_REGEX - Matches 3 or 6 digit hexadecimal color codes (e.g., #fff, #ffffff).
 * @constant {RegExp} URL_REGEX - Matches HTTP and HTTPS URLs.
 * @constant {RegExp} EMAIL_REGEX - Matches standard email addresses.
 * @constant {RegExp} SHA3_REGEX - Matches 128-character hexadecimal SHA3 hashes.
 *
 * @example
 * // Validate a hex color
 * HEX_COLOR_REGEX.test('#1a2b3c'); // true
 *
 * @example
 * // Validate a URL
 * URL_REGEX.test('https://example.com'); // true
 *
 * @example
 * // Validate an email
 * EMAIL_REGEX.test('user@example.com'); // true
 *
 * @example
 * // Validate a SHA3 hash
 * SHA3_REGEX.test('a'.repeat(128)); // true
 */
const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const SHA3_REGEX = /^[a-f0-9]{128}$/;
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

module.exports = {
  escapeRegex,
  HEX_COLOR_REGEX,
  URL_REGEX,
  EMAIL_REGEX,
  SHA3_REGEX
};
