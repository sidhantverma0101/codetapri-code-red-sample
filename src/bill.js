import { priceOf } from './menu.js';

/**
 * One line of the tab looks like { by: 'Asha', item: 'chai', quantity: 2 }.
 */
export const lineTotal = (line) => priceOf(line.item) * line.quantity;

const add = (amounts) => amounts.reduce((sum, amount) => sum + amount, 0);

export const billTotal = (lines) => add(lines.map(lineTotal));

/** How many cups and plates there are. */
export const itemCount = (lines) => add(lines.map((line) => line.quantity));

/** Everyone on the tab, in the order they joined it. */
export const people = (lines) => [...new Set(lines.map((line) => line.by))];

/** What each person owes. */
export function shares(lines) {
  return people(lines).map((name) => {
    const ordered = lines.filter((line) => line.by === name);
    return { name, amount: add(ordered.map(lineTotal)) };
  });
}
