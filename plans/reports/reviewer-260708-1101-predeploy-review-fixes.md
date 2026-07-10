# Pre-deploy Adversarial Review — Today's Changes

Date: 2026-07-08 · Scope: 11 source files changed today (upload→Storage, proxy cookie clearing, filter/carousel/dropdown). Method: 4 concern-scoped reviewers → per-finding adversarial verify (skeptic refute) → orchestrator adjudication (read code, live repro). 9 findings raised, **9 CONFIRMED**, all fixed via TDD (RED→GREEN).

## Findings & fixes

| # | Sev | File | Defect | Fix |
|---|-----|------|--------|-----|
| 1 | **CRITICAL** | proxy.ts | Stale-cookie filter (`includes("-auth-token")`) also matched the PKCE `sb-*-auth-token-code-verifier`; on `/auth/callback` getUser errors 400 → verifier deleted → `exchangeCodeForSession` fails → **every Google login breaks**. | Match session cookie + chunks only: `/^sb-.*-auth-token(\.\d+)?$/` (excludes `-code-verifier`). |
| 2 | HIGH | proxy.ts | The two early-return redirects built fresh `NextResponse.redirect(...)`, dropping the Set-Cookie headers from session-refresh (setAll) and stale-cookie clearing. | `redirectCarrying()` copies `response.cookies` onto the redirect. |
| 3 | HIGH (×2) | app/kudos/actions.ts | Own-folder image-URL check was `startsWith` → `.../{me}/../someone-else/x.png` passed but URL-normalizes to a foreign folder (attach arbitrary/other-user's file). | `isOwnKudoImageUrl()` parses the URL and matches path segments EXACTLY (`storage/v1/object/public/kudo-images/{me}/{file}`, filename `^[\w.-]+$`); `..` collapses → rejected. |
| 4 | MEDIUM | app/kudos/actions.ts | `image_count: imageUrls.length \|\| imageCount` fell back to the unvalidated client `imageCount` when no URLs (0 is falsy). | Always `image_count: imageUrls.length`; dropped the client field. |
| 5 | MEDIUM | components/kudos/highlight-carousel.tsx | Re-center effect keyed on derived `mid`; totals 2 and 4 both compute `mid=4`, so a 4→2 filter change didn't re-center → stale pos out of the smaller track's bounds → blank carousel. | Key the effect on `[total, mid]`. |
| 6 | HIGH | components/kudos/write-kudo-form.tsx | Cancel button never disabled → could navigate away mid upload+submit. | `disabled={pending \|\| uploading}`. |
| 7 | HIGH | components/kudos/write-kudo-form.tsx + actions.ts | Images upload client-side BEFORE server validation → a rejected kudo orphans files; resubmit re-uploaded the SAME files (doubling). Stale comment in actions.ts claimed "before any Storage upload". | Reuse uploaded URLs per File (`uploadedByFile` ref) → no re-upload/doubling on retry; removed the stale comment. |
| 8 | LOW | lib/kudos/upload-kudo-images.ts | Mid-batch upload failure orphans already-uploaded files; retry compounded. | Retry-compounding removed by #7's reuse. Residual within-single-call partial orphan on a public bucket documented in docs/deployment.md (harmless). |

## Verification
- Unit: **1597 passing** (74 files, 0 fail), incl. new RED→GREEN tests for #1–#7.
- Build + TypeScript: clean.
- Live (dev server + Supabase): garbage session cookie → `/kudos` 200 (no crash); PKCE `-code-verifier` cookie NOT cleared on `/auth/callback`; stale-cookie visitor to `/profile` → 307 `/login` WITH the deletion cookie; real multi-step image upload → kudo persisted with own-folder URL, image fetch 200; anon + wrong-folder Storage upload → 400 (RLS). Test data cleaned.

## Inspection verdict
- criticalCount: 0 (the CRITICAL was fixed + verified). refuted: [] · unproven: [] · reachableRegressions: [].
- **decision: SEALED** — no blockers remain from today's changes.

## Unresolved questions
- Residual orphaned Storage file when a server-side rejection follows a successful client upload (rare, public bucket, harmless). Add a DELETE RLS policy + client cleanup, or a periodic sweep — later. Not a deploy blocker.
