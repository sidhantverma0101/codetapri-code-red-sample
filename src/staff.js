import { scryptSync, timingSafeEqual } from 'node:crypto';

const scramble = (pin) => scryptSync(pin, 'tapri-tab', 32);

/** Made-up people for practice. A real app would never keep PINs in its code. */
const STAFF = { meena: scramble('2468'), raju: scramble('1357') };

export const pinFits = (name, pin) => Object.hasOwn(STAFF, name) && timingSafeEqual(STAFF[name], scramble(pin));
