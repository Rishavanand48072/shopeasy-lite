const test = require('node:test');
const assert = require('node:assert');
const { addItem, total } = require('../src/cart');

test('adds item', () => {
  assert.equal(addItem([], 'Pen', 10).length, 1);
});

test('total', () => {
  assert.equal(total(addItem([], 'Pen', 10, 2)), 20);
});

test('rejects negative price', () => {
  assert.throws(() => addItem([], 'Pen', -1));
});
