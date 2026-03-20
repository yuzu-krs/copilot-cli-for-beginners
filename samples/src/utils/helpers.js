/**
 * Utility helper functions
 * Used throughout the application for common operations
 */

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

const MIN_PASSWORD_LENGTH = 8;

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  return password.length >= MIN_PASSWORD_LENGTH;
}

function parseJSON(str) {
  return JSON.parse(str);
}

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

module.exports = {
  formatDate,
  capitalize,
  debounce,
  parseJSON,
  generateId,
  validateEmail,
  validatePassword,
  MIN_PASSWORD_LENGTH
};
