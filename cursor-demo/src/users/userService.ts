import { logger } from "../utils/logger.js";

export interface User {
  id: string;
  name: string;
  createdAt: Date;
}

const USERS: User[] = Array.from({ length: 42 }, (_, i) => ({
  id: `u_${i + 1}`,
  name: `User ${i + 1}`,
  createdAt: new Date(2026, 0, 1 + i),
}));

/**
 * Returns all users at once.
 *
 * NOTE (demo): issue PROJ-201 asks to add limit/offset pagination with
 * validation. This module correctly uses the shared logger, so the sub-agent
 * logging audit should flag orders/payments but NOT this file.
 */
export function listUsers(): User[] {
  logger.info("listing users", { count: USERS.length });
  return USERS;
}
