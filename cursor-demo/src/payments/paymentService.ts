export interface PaymentProfile {
  cardLast4: string;
  token: string;
}

export interface Customer {
  id: string;
  name: string;
  /** Guest customers have no saved payment profile. */
  paymentProfile?: PaymentProfile;
}

export interface AuthResult {
  authorized: boolean;
  last4: string;
}

/**
 * Authorizes a payment for a customer.
 *
 * NOTE (demo): this contains the bug referenced by incident INC-1039. It reads
 * `customer.paymentProfile.token` without checking whether a profile exists, so
 * guest checkout (no profile) crashes at runtime.
 */
export function authorizePayment(customer: Customer, amountCents: number): AuthResult {
  // Logging standard violation (demo): writing to stdout directly instead of the shared logger.
  process.stdout.write(`authorizing ${amountCents} for ${customer.id}\n`);

  // The `!` silences the compiler but crashes at runtime for guests (no profile).
  const token = customer.paymentProfile!.token;
  return { authorized: token.length > 0 && amountCents > 0, last4: customer.paymentProfile!.cardLast4 };
}
