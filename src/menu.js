/** Prices are in paise. */
export const MENU = {
  chai: { name: 'Cutting chai', price: 1500 },
  samosa: { name: 'Samosa plate', price: 6000 },
  'lemon-tea': { name: 'Lemon tea', price: 2000 },
  'bun-maska': { name: 'Bun maska', price: 3500 },
  poha: { name: 'Poha', price: 4000 },
};

export function priceOf(item) {
  if (!Object.hasOwn(MENU, item)) throw new Error('Not on the menu: ' + item);
  return MENU[item].price;
}
