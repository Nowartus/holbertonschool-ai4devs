function calculateDiscountedTotal(prices, discountPercent) {
  let subtotal = 0;
  for (let i = 0; i < prices.length; i++) {
    subtotal += prices[i];
  }
  const clamped = Math.min(Math.max(discountPercent, 0), 100);
  const discount = (subtotal * clamped) / 100;
  return subtotal - discount;
}

const cart = [20, 30, 50];
const total10 = calculateDiscountedTotal(cart, 10);
const total60 = calculateDiscountedTotal(cart, 60);
if (total10 !== 90 || total60 !== 40) {
  throw new Error("Unexpected discount calculation");
}
console.log("Total:", total10);
console.log("VIP Total:", total60);
