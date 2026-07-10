---
name: project-next16-conventions
description: Next.js 16 in this repo renames middleware.ts to proxy.ts and other APIs differ from training data
metadata:
  type: project
---

This repo pins `next@16.2.10`. AGENTS.md warns training data is stale for this
version — verify any "that's not how Next.js works" instinct against
`node_modules/next/dist/docs/` before flagging it as a bug.

Confirmed-real Next 16 changes seen so far:
- `middleware.ts` is deprecated/renamed to `proxy.ts` (root-level, exports a
  `proxy` function + optional `config.matcher`). Verified against
  `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.
  Proxy defaults to Node.js runtime (not Edge).
- Proxy docs explicitly warn: a matcher change/refactor that moves a Server
  Function to a different route can silently drop proxy coverage — Server
  Functions are POSTs to the page route, not separate routes. Always verify
  auth inside the Server Action itself, don't rely on proxy alone.
- `searchParams`, `cookies()`, `headers()` are async (must `await`) — same as
  Next 15, still true in 16.

**Why:** avoids wasting review time "correcting" code that is actually right
for this specific Next version, and catches the cases where proxy-only auth
gating is insufficient.
**How to apply:** when reviewing routing/middleware/auth-gating code in this
repo, check the local docs snapshot first, then reason about proxy coverage
gaps explicitly (don't assume proxy.ts matcher covers every mutating path).
