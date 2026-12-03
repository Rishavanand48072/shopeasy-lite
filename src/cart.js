function addItem(cart, name, price, qty = 1) {
  if (price < 0 || qty < 1) throw new Error('Invalid input');
  return [...cart, { name, price, qty }];
}
function total(cart) {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}
module.exports = { addItem, total };
