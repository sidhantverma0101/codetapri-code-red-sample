import { randomUUID } from 'node:crypto';
import { SIGNED_IN_FOR } from './settings.js';

const sessions = new Map();

/** Remembers who signed in and returns the token for their cookie. */
export function openSession(name, now = Date.now()) {
  const token = randomUUID();
  sessions.set(token, { name, until: now + SIGNED_IN_FOR });
  return token;
}

/** Who a token belongs to, or null once it has ended. */
export function whoIs(token, now = Date.now()) {
  const session = sessions.get(token);
  return session && now < session.until ? session.name : null;
}

export const closeSession = (token) => sessions.delete(token);
