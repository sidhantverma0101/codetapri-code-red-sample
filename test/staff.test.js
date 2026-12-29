import assert from 'node:assert/strict';
import { test } from 'node:test';
import { closeSession, openSession, whoIs } from '../src/sessions.js';
import { pinFits } from '../src/staff.js';
import { countTry, mayTry } from '../src/tries.js';

const HOUR = 3_600_000;
const START = Date.parse('2026-12-29T18:00:00+05:30');

test('only the right PIN fits', () => {
  assert.equal(pinFits('meena', '2468'), true);
  assert.equal(pinFits('meena', '1357'), false);
  assert.equal(pinFits('nobody', '2468'), false);
});

test('five failed PINs mean a minute of waiting', () => {
  for (let i = 0; i < 5; i++) countTry('meena', false, START);
  assert.equal(mayTry('meena', START + 59_000), false);
  assert.equal(mayTry('meena', START + 61_000), true);
  assert.equal(mayTry('raju', START), true);
});

test('a new session knows whose it is', () => {
  assert.equal(whoIs(openSession('meena', START), START), 'meena');
  assert.equal(whoIs('made-up', START), null);
});

test('staff stay signed in for their whole shift', () => {
  const token = openSession('meena', START);
  assert.equal(whoIs(token, START + 7 * HOUR), 'meena');
});

test('a session ends after the shift, or when they sign out', () => {
  const token = openSession('raju', START);
  assert.equal(whoIs(token, START + 9 * HOUR), null);
  const other = openSession('raju', START);
  closeSession(other);
  assert.equal(whoIs(other, START), null);
});
