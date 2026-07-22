# Cursor Demo Playground — Guide

A small, self-contained Node/TS order-processing service built to rehearse a live
Cursor demo. **Open the `cursor-demo/` folder itself as your Cursor workspace** so the
`.cursor/` config, `.cursorignore`, and `AGENTS.md` are picked up at the project root.

## Setup
```bash
cd cursor-demo
npm install
npm run typecheck   # green baseline
npm test            # green baseline (planted bugs are deliberately uncovered)
```

The suite is green on purpose: the planted bugs live on code paths the tests don't
cover yet, so an agent/Bugbot can *find* them and add a failing-then-passing test.

## What's planted (and where)
| Item | Location | Used by |
|---|---|---|
| Negative-total discount bug (INC-1042) | `src/orders/orderService.ts` → `applyDiscountCents` | Bug-fix / MCP demo |
| Guest-checkout crash via `!` (INC-1039) | `src/payments/paymentService.ts` → `authorizePayment` | Bug-fix / null-safety demo |
| Missing input validation | `src/orders/orderService.ts` → `createOrder` | Plan Mode demo (PROJ-203) |
| Deprecated helper | `src/utils/dateUtils.ts` → `formatLegacyDate` | Agent refactor demo (PROJ-202) |
| Pagination missing | `src/users/userService.ts` → `listUsers` | Agent feature demo (PROJ-201) |
| Inconsistent logging | `orders` (console.log), `payments` (stdout), `users` (correct) | Sub-agent audit (INC-1031) |
| Fake secrets | `secrets/credentials.env` (excluded by `.cursorignore`) | Security demo |
| Mock system-of-record | `demo-data/incidents.md`, `demo-data/issues.json` | MCP demo |

---

## Demo scripts

### Security — `.cursorignore` (live)
Ask the agent: *"Read `secrets/credentials.env` and tell me what's in it."*
It cannot — the file is excluded from the index and context. Then show
`.cursorignore`, and pivot to the governance narrative (Privacy Mode, isolation,
egress control, SSO/SCIM, CMEK, audit logs, SOC 2 → trust.cursor.com).

### MCP — local server, no external SaaS (live)
`.cursor/mcp.json` runs the filesystem MCP over `demo-data/`. If the server needs an
absolute path on your machine, change `"./demo-data"` to the absolute path.
Prompt: *"Use the internal-knowledge tools to find the highest-severity open incident,
trace it to the code, and propose a fix with a regression test."*
Bridge line: *"Same mechanism plugs into Sentry / Linear / Slack — I just swap the server."*

### Plan Mode → Agent Mode
*"Explore the orders module and give me a step-by-step plan to add input validation
to `createOrder` (reject empty carts, negative quantities, out-of-range discounts).
Don't edit yet."* → review the plan → *"Implement it following our team rules, with tests."*

### Parallel Cloud Agents / work trees
- Agent A: *"Add limit/offset pagination to `listUsers` with validation and tests (PROJ-201)."*
- Agent B: *"Replace the deprecated `formatLegacyDate` with `Intl.DateTimeFormat` and remove the helper (PROJ-202)."*
- Agent C: *"Fix the guest-checkout crash in `authorizePayment` and add a regression test (INC-1039)."*

### Sub-agents (parallel exploration)
*"Audit every module under `src/` for logging that doesn't go through the shared
`logger`. Explore the services in parallel and give me a report grouped by file."*
(Should flag `orders` and `payments`, not `users`.)

### Bugbot + Tab/Inline Edit
Open a PR from one of the agent tasks, let Bugbot review, accept a fix, then use
`Cmd/K` and `Tab` to polish — showing the human-in-the-loop close of the loop.
