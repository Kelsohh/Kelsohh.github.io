import { createOrder, calculateOrderTotalCents } from "./orders/orderService.js";
import { listUsers } from "./users/userService.js";
import { formatLegacyDate } from "./utils/dateUtils.js";

const order = createOrder(
  [
    { sku: "PS-2026", unitPriceCents: 5000, quantity: 2 },
    { sku: "LR-2026", unitPriceCents: 3000, quantity: 1 },
  ],
  20,
);

const totalCents = calculateOrderTotalCents(order);
console.log(`Order total: ${(totalCents / 100).toFixed(2)}`);

const users = listUsers();
console.log(`First user joined: ${formatLegacyDate(users[0]!.createdAt)}`);
