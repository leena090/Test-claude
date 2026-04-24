const assert = require('assert');
const { greet } = require('./index');

assert.strictEqual(greet('World'), 'Hello, World! Welcome to Cowork.');
assert.strictEqual(greet('Cowork'), 'Hello, Cowork! Welcome to Cowork.');

console.log('All tests passed.');
