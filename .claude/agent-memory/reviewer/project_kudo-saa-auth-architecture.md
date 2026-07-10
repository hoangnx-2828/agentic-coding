---
name: project-kudo-saa-auth-architecture
description: Login screen is Google-OAuth-only by product decision, but email/password signup remains live and creates an unauthenticated-user bypass
metadata:
  type: project
---

Per `plans/260702-1221-login-google-oauth/clarifications.md`, the Login
screen (MoMorph GzbNeVGJHz) was decided to be Google OAuth only — the
original email/password scaffold (`login`/`signup` actions in
`app/(auth)/actions.ts`, `app/(auth)/signup/page.tsx`) predates this
decision.

As of the 2026-07-02 review: `login` (email+password sign-in) is dead code
(no page imports it — safe residue). But `signup` + `/signup` page are still
fully wired, and `supabase/config.toml` still has
`[auth.email] enable_signup = true`, `enable_confirmations = false` — so
anyone can visit `/signup`, register with any email/password, and land an
authenticated session in `/notes` immediately, completely bypassing the
Google-only policy this feature was built to establish. Flagged as the
top Critical finding in that review (auth-policy-bypass, not just dead code).

**Why:** this is easy to miss because the reviewed diff/scope is the Login
screen files, and the bypass lives in a sibling screen (`/signup`) + a config
file (`supabase/config.toml`) that don't look like "login feature" files at
first glance.
**How to apply:** whenever reviewing an auth-method restriction (e.g. "SSO
only", "Google only"), explicitly check sibling auth routes and the
Supabase/IdP config for alternate paths that still grant a session — a UI
that hides a login method doesn't disable the underlying auth capability.
