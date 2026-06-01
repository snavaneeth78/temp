const test = require('node:test');
const assert = require('node:assert');
const { greet } = require('../src/greet');

test('greets a named person', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
});

test('falls back when name is missing or empty', () => {
  assert.strictEqual(greet(), 'Hello, there!');
  assert.strictEqual(greet(''), 'Hello, there!');
});
