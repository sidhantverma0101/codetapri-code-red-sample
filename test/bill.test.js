import assert from 'node:assert/strict';
import { test } from 'node:test';
import { billTotal, lineTotal, people, shares, splitEvenly } from '../src/bill.js';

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

test('people are listed once each', () => {
  assert.deepEqual(people(TAB), ['Asha', 'Ravi']);
});

test('each person owes what they ordered', () => {
  assert.deepEqual(shares(TAB), [
    { name: 'Asha', amount: 9000 },
    { name: 'Ravi', amount: 4000 },
  ]);
});

test('an amount is split without losing a paisa', () => {
  assert.deepEqual(splitEvenly(1000, 3), [334, 333, 333]);
});

test('a friend who only shares a plate is on the tab', () => {
  const tab = [{ by: 'Asha', item: 'samosa', quantity: 1, sharedBy: ['Asha', 'Meera'] }];
  assert.deepEqual(people(tab), ['Asha', 'Meera']);
  assert.equal(shares(tab)[1].amount, 3000);
});

test('what everyone pays adds up to the bill', () => {
  const tab = [...TAB, { by: 'Ravi', item: 'samosa', quantity: 2, sharedBy: ['Asha', 'Ravi', 'Meera'] }];
  const paid = shares(tab).reduce((sum, share) => sum + share.amount, 0);
  assert.equal(paid, billTotal(tab));
});

test('something that is not on the menu is refused', () => {
  assert.throws(() => lineTotal({ by: 'Asha', item: 'pizza', quantity: 1 }), /Not on the menu/);
});
