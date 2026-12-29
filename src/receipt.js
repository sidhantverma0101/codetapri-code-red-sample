import { billTotal, itemCount, lineTotal, shares } from './bill.js';
import { MENU } from './menu.js';

export const rupees = (paise) => '₹' + (paise / 100).toFixed(2);

const row = (label, paise) => label.padEnd(28) + rupees(paise).padStart(10);

const byAmount = (lines) => shares(lines).sort((a, b) => b.amount - a.amount);

function biggestOrder(lines) {
  const top = byAmount(lines)[0];
  return ['Biggest order: ' + top.name + ', ' + rupees(top.amount)];
}

export function receipt(lines) {
  return [
    'TAPRI TAB',
    ...lines.map((line) => row(line.quantity + ' x ' + MENU[line.item].name, lineTotal(line))),
    'Items: ' + itemCount(lines),
    row('Total', billTotal(lines)),
    '',
    'Each person pays',
    ...shares(lines).map((share) => row(share.name, share.amount)),
    '',
    ...biggestOrder(lines),
  ].join('\n');
}
