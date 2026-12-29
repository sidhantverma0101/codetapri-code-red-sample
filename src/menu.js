/** Prices are in paise. */
export const MENU = {
  chai: { name: 'Cutting chai', price: 1500 },
  samosa: { name: 'Samosa plate', price: 6000 },
  maggi: { name: 'Maggi', price: 5000 },
  water: { name: 'Water bottle', price: 2000 },
  poha: { name: 'Poha', price: 4000 },
};

export function priceOf(item) {
  if (!Object.hasOwn(MENU, item)) throw new Error('Not on the menu: ' + item);
  return MENU[item].price;
}
