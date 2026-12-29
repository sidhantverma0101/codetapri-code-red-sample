import { TRIES, WAIT } from './settings.js';

const failed = new Map();

export function mayTry(name, now = Date.now()) {
  const last = failed.get(name);
  return !last || last.count < TRIES || now >= last.at + WAIT;
}

export function countTry(name, worked, now = Date.now()) {
  if (worked) failed.delete(name);
  else failed.set(name, { count: (failed.get(name)?.count ?? 0) + 1, at: now });
}
