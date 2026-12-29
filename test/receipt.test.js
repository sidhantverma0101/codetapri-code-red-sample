import assert from 'node:assert/strict';
import { test } from 'node:test';
import { receipt, rupees } from '../src/receipt.js';

test('paise are shown as rupees', () => {
  assert.equal(rupees(1550), '₹15.50');
});

test('the receipt lists the lines, the total and the people', () => {
  const text = receipt([{ by: 'Asha', item: 'chai', quantity: 2 }]);
  assert.match(text, /2 x Cutting chai +₹30\.00/);
  assert.match(text, /Total +₹30\.00/);
  assert.match(text, /Asha +₹30\.00/);
});
