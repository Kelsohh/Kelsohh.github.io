# AGENTS.md

This is a small order-processing service used to demo Cursor's agent workflows.

## Project layout
- `src/orders` — order total calculation and validation
- `src/payments` — payment authorization
- `src/users` — user listing (pagination)
- `src/utils` — shared helpers (`logger`, `dateUtils`)
- `src/errors.ts` — typed error classes

## Conventions
- Money is always integer **cents**. Discounts are integer **percentages** (0–100).
- Validate inputs at every public entry point; throw `ValidationError` on bad input.
- Log only through the shared `logger` (`src/utils/logger.ts`).
- `dateUtils.formatLegacyDate` is **deprecated** — prefer the standard `Intl` APIs.

## Commands
- Install: `npm install`
- Test: `npm test`
- Type-check: `npm run typecheck`
- Build: `npm run build`

## Definition of done
- Types pass (`npm run typecheck`), tests pass (`npm test`), and any bug fix
  includes a regression test.
