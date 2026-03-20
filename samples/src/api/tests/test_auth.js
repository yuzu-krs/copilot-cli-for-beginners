const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { validateLoginInput } = require('../loginValidation');

describe('validateLoginInput', () => {
  it('should return invalid when email and password are missing', () => {
    const result = validateLoginInput('', '');
    assert.equal(result.valid, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, 'Email and password are required');
  });

  it('should return invalid when email is missing', () => {
    const result = validateLoginInput('', 'password123');
    assert.equal(result.valid, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, 'Email and password are required');
  });

  it('should return invalid when password is missing', () => {
    const result = validateLoginInput('user@example.com', '');
    assert.equal(result.valid, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, 'Email and password are required');
  });

  it('should return invalid for a malformed email address', () => {
    const result = validateLoginInput('not-an-email', 'password123');
    assert.equal(result.valid, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, 'Invalid email format');
  });

  it('should return invalid when password is shorter than 8 characters', () => {
    const result = validateLoginInput('user@example.com', 'short');
    assert.equal(result.valid, false);
    assert.equal(result.status, 400);
    assert.equal(result.error, 'Password must be at least 8 characters');
  });

  it('should return valid for correct email and password', () => {
    const result = validateLoginInput('user@example.com', 'securepassword');
    assert.equal(result.valid, true);
    assert.equal(result.error, undefined);
  });
});
