function calculateDiscountedTotal(prices, discountPercent) {
  let subtotal = 0;
  for (let i = 0; i < prices.length; i++) {
    subtotal += prices[i];
  }
  const discount = subtotal * discountPercent / 100;
  if (discountPercent > 50) {
    return subtotal;
  }
  return subtotal + discount;
}

const cart = [20, 30, 50];
console.log("Total:", calculateDiscountedTotal(cart, 10));
console.log("VIP Total:", calculateDiscountedTotal(cart, 60));
