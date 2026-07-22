# Production Incidents (mock system-of-record for the MCP demo)

This file stands in for an external system like Sentry or PagerDuty. In the demo,
the agent reads it through the `internal-knowledge` MCP server, then traces the
issue into the codebase.

---

## INC-1042 — SEV1 — Checkout totals occasionally negative
- **Service:** orders
- **Symptom:** Some carts with a discount produce a negative `total`, which then
  fails downstream payment authorization.
- **First seen:** 2026-07-19
- **Suspected area:** discount handling in `src/orders/orderService.ts`
- **Status:** OPEN

## INC-1039 — SEV2 — Payment authorization throws on guest checkout
- **Service:** payments
- **Symptom:** `NullPointerError`-style crash when a customer has no saved
  payment profile (guest checkout).
- **First seen:** 2026-07-17
- **Suspected area:** `src/payments/paymentService.ts`
- **Status:** OPEN

## INC-1031 — SEV3 — Inconsistent log formats break log ingestion
- **Service:** platform-wide
- **Symptom:** Some services log JSON, others log plain strings; the log pipeline
  drops the non-JSON lines.
- **First seen:** 2026-07-11
- **Suspected area:** logging across `src/**`
- **Status:** OPEN
