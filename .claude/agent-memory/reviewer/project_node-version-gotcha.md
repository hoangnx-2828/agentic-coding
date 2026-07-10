---
name: project-node-version-gotcha
description: kudo-saa requires Node 22 but the shell's active nvm version is 20.9 — vitest/rolldown crashes with a misleading error otherwise
metadata:
  type: project
---

Running `npm run test` (or `npx tsc`, `npm run lint`) with the shell's default
Node (v20.9.0 via nvm) makes vitest 4 / rolldown crash at startup with:
`SyntaxError: The requested module 'node:util' does not provide an export
named 'styleText'` — this looks like a broken dependency but is purely a Node
version mismatch (`styleText` landed in Node ~21.7+/22).

Fix: `source ~/.nvm/nvm.sh; nvm use 22` before any npm script in this repo.
Node 22 (v22.23.1) is already installed via nvm in this environment.

**Why:** `package.json` has no `"engines"` field and there's no `.nvmrc`, so
nothing enforces or documents the Node 22 requirement — easy to burn time
debugging a phantom dependency failure. Flagged this gap as a review finding
(add `engines.node` + `.nvmrc`) in the 2026-07-02 login-feature review.
**How to apply:** always `nvm use 22` first when asked to run
build/lint/test/tsc commands in this repo. If test/lint output looks like a
tooling crash rather than an assertion failure, suspect Node version first.
