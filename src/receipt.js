import { billTotal, lineTotal, shares } from './bill.js';
import { MENU } from './menu.js';

export const rupees = (paise) => '₹' + (paise / 100).toFixed(2);

const row = (label, paise) => label.padEnd(28) + rupees(paise).padStart(10);

const sharers = (line) => (line.sharedBy ? ['    shared by ' + line.sharedBy.join(', ')] : []);

export function receipt(lines) {
  return [
    'TAPRI TAB',
    ...lines.flatMap((line) => [row(line.quantity + ' x ' + MENU[line.item].name, lineTotal(line)), ...sharers(line)]),
    row('Total', billTotal(lines)),
    '',
    'Each person pays',
    ...shares(lines).map((share) => row(share.name, share.amount)),
  ].join('\n');
}
