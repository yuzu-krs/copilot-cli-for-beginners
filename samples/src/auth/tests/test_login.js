const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { validateEmail } = require('../login');

describe('validateEmail', () => {
  it('should return true for a valid email address', () => {
    assert.equal(validateEmail('user@example.com'), true);
  });

  it('should return true for an email with subdomains', () => {
    assert.equal(validateEmail('user@mail.example.com'), true);
  });

  it('should return false for an email missing the @ symbol', () => {
    assert.equal(validateEmail('userexample.com'), false);
  });

  it('should return false for an email missing the domain', () => {
    assert.equal(validateEmail('user@'), false);
  });

  it('should return false for an email missing the local part', () => {
    assert.equal(validateEmail('@example.com'), false);
  });

  it('should return false for an empty string', () => {
    assert.equal(validateEmail(''), false);
  });

  it('should return false for a string with spaces', () => {
    assert.equal(validateEmail('user @example.com'), false);
  });
});

describe('handleLogin input validation', () => {
  beforeEach(() => {
    global.fetch = async () => ({ ok: true, json: async () => ({}) });
    global.localStorage = { setItem: () => {} };
  });

  it('should throw when email and password are missing', async () => {
    const { handleLogin } = require('../login');

    await assert.rejects(
      () => handleLogin('', ''),
      { message: 'Email and password are required' }
    );
  });

  it('should throw when email format is invalid', async () => {
    const { handleLogin } = require('../login');

    await assert.rejects(
      () => handleLogin('not-an-email', 'password123'),
      { message: 'Invalid email format' }
    );
  });

  it('should throw when password is shorter than 8 characters', async () => {
    const { handleLogin } = require('../login');

    await assert.rejects(
      () => handleLogin('user@example.com', 'short'),
      { message: 'Password must be at least 8 characters' }
    );
  });
});
