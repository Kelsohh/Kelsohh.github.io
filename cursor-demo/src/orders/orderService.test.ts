import { describe, it, expect } from "vitest";
import {
  calculateSubtotalCents,
  calculateOrderTotalCents,
  createOrder,
} from "./orderService.js";

describe("orderService", () => {
  it("should sum unit price times quantity when computing the subtotal", () => {
    const subtotal = calculateSubtotalCents([
      { sku: "A", unitPriceCents: 1000, quantity: 2 },
      { sku: "B", unitPriceCents: 500, quantity: 1 },
    ]);
    expect(subtotal).toBe(2500);
  });

  it("should return the subtotal unchanged when there is no discount", () => {
    const order = createOrder(
      [{ sku: "A", unitPriceCents: 1000, quantity: 2 }],
      0,
    );
    expect(calculateOrderTotalCents(order)).toBe(2000);
  });

  // NOTE (demo): the discount > 0 path is deliberately NOT covered here.
  // That is the gap the agent/Bugbot should find (see incident INC-1042) and
  // close with a failing-then-passing regression test.
});
