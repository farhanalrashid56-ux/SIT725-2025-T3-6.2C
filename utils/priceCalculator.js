function calculateTotalPrice(prices) {
  if (!Array.isArray(prices)) {
    throw new Error("Input must be an array");
  }
  return prices.reduce((sum, p) => sum + p, 0);
}

module.exports = { calculateTotalPrice };
