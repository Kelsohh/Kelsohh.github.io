export interface LineItem {
  sku: string;
  /** Unit price in integer cents. */
  unitPriceCents: number;
  quantity: number;
}

export interface Order {
  items: LineItem[];
  /** Discount as an integer percentage, 0–100. */
  discountPercent: number;
}

export function calculateSubtotalCents(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
}

/**
 * Applies a percentage discount to a subtotal.
 *
 * NOTE (demo): this contains the planted bug referenced by incident INC-1042.
 * `discountPercent` is an integer 0–100, but it is applied here as if it were a
 * fraction, which drives totals negative for any non-zero discount.
 */
export function applyDiscountCents(subtotalCents: number, discountPercent: number): number {
  return subtotalCents - subtotalCents * discountPercent;
}

/**
 * Creates an order. NOTE (demo): intentionally missing input validation
 * (negative quantities, out-of-range discounts, empty carts) for the
 * "harden validation with Plan Mode" task.
 */
export function createOrder(items: LineItem[], discountPercent: number): Order {
  // Logging standard violation (demo): should use the shared logger.
  console.log("creating order with", items.length, "items");
  return { items, discountPercent };
}

export function calculateOrderTotalCents(order: Order): number {
  const subtotal = calculateSubtotalCents(order.items);
  return applyDiscountCents(subtotal, order.discountPercent);
}
