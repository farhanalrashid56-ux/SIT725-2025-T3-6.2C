const { expect } = require("chai");
const { calculateTotalPrice } = require("../utils/priceCalculator");

describe("Price Calculator", () => {
  it("should sum valid prices", () => {
    const result = calculateTotalPrice([10, 20, 5]);
    expect(result).to.equal(35);
  });

  it("should return 0 for empty array", () => {
    const result = calculateTotalPrice([]);
    expect(result).to.equal(0);
  });

  it("should throw error for invalid input", () => {
    expect(() => calculateTotalPrice("abc")).to.throw();
  });
});
