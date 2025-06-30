// * In this file we define several regular expressions that can be used for validation purposes in various parts of the application.

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

module.exports = {
  HEX_COLOR_REGEX,
  URL_REGEX,
  EMAIL_REGEX
};