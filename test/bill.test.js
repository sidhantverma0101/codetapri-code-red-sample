import assert from 'node:assert/strict';
import { test } from 'node:test';
import { billTotal, itemCount, lineTotal, people, shares } from '../src/bill.js';

const TAB = [
  { by: 'Asha', item: 'chai', quantity: 2 },
  { by: 'Ravi', item: 'poha', quantity: 1 },
  { by: 'Asha', item: 'samosa', quantity: 1 },
];

test('a line costs its price times how many', () => {
  assert.equal(lineTotal(TAB[0]), 3000);
});

test('the bill adds up every line', () => {
  assert.equal(billTotal(TAB), 13000);
});

test('items are counted, not lines', () => {
  assert.equal(itemCount(TAB), 4);
  assert.equal(itemCount([]), 0);
});

test('people are listed once each', () => {
  assert.deepEqual(people(TAB), ['Asha', 'Ravi']);
});

test('each person owes what they ordered', () => {
  assert.deepEqual(shares(TAB), [
    { name: 'Asha', amount: 9000 },
    { name: 'Ravi', amount: 4000 },
  ]);
});

test('something that is not on the menu is refused', () => {
  assert.throws(() => lineTotal({ by: 'Asha', item: 'pizza', quantity: 1 }), /Not on the menu/);
});
