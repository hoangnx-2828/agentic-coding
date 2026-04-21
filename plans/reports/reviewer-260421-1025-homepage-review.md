# Code Review: Homepage Implementation

**Date:** 2026-04-21
**Reviewer:** reviewer agent
**Status:** DONE_WITH_CONCERNS

---

## Scope

- **Files reviewed:** 17 (10 new, 7 modified)
- **LOC:** ~600 total across components
- **Focus:** Correctness, security, architecture, accessibility, edge cases

---

## Overall Assessment

Implementation is solid for a v1. Server/client component split is correct, i18n integration is consistent, and auth gating follows the spec (admin role read from `app_metadata` server-side only). Two concerns need addressing before production: the `HeroSection` server component accessing `process.env` without a missing-env guard that produces a broken countdown silently, and the `AwardsSection` using `t.raw()` on untrusted JSON data from translation files without type validation. Remaining issues are minor or suggestions.

---

## Critical Issues

None.

---

## High Priority

### 1. `HeroSection`: Empty `targetDate` string passed to `CountdownTimer` silently shows 00:00:00 (warning)

**File:** `src/components/hero-section.tsx:8`

```ts
const eventStartTime = process.env.NEXT_PUBLIC_EVENT_START_TIME ?? "";
```

When the env var is absent the fallback `""` is passed to `CountdownTimer`. Inside `calculateTimeLeft`, `new Date("")` returns `Invalid Date` (NaN check handles it), so the timer displays `00:00:00` with no visual indicator that the date is unconfigured. This is a silent misconfiguration: the page looks "done" but the countdown is wrong.

**Fix:** Either throw/warn at startup or render a visible placeholder when the env is absent.

```ts
const eventStartTime = process.env.NEXT_PUBLIC_EVENT_START_TIME;
// In JSX:
{eventStartTime ? <CountdownTimer targetDate={eventStartTime} /> : <p className="...">Date TBC</p>}
```

---

### 2. `AwardsSection`: `t.raw()` cast is unsafe (warning)

**File:** `src/components/awards-section.tsx:14`

```ts
const items = t.raw("awards.items") as AwardItem[];
```

`t.raw()` returns `unknown`. The `as AwardItem[]` cast bypasses TypeScript at runtime. If a translation file is malformed (missing `slug`, wrong shape), `.map()` on line 41 silently passes `undefined` values to `AwardCard`, which then passes them to `<Image src={...} />` — this throws a Next.js Image error in production.

**Fix:** Add a runtime guard:

```ts
const raw = t.raw("awards.items");
const items = Array.isArray(raw) ? (raw as AwardItem[]) : [];
```

Or use a Zod schema for full safety.

---

## Medium Priority

### 3. `ProfileDropdown`: `handleLogout` creates a new Supabase browser client on every click (suggestion)

**File:** `src/components/profile-dropdown.tsx:34-39`

```ts
async function handleLogout() {
    const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
    await supabase.auth.signOut();
    router.push("/login");
}
```

`createBrowserClient` is called inline on every logout click. While not a security issue, it's wasteful. More importantly, `router.push("/login")` runs regardless of whether `signOut` succeeds. If `signOut` throws (network error), the user is redirected to `/login` but their server-side session cookie may still be valid, leading to an immediate bounce back.

**Fix:** Wrap in try/catch and only redirect on success; handle the error state.

```ts
async function handleLogout() {
    try {
        const supabase = createBrowserClient(...);
        await supabase.auth.signOut();
        router.push("/login");
    } catch {
        // show toast / error state
    }
}
```

---

### 4. `Header`: Auth failure silently defaults `isAdmin = false` — correct but undocumented (suggestion)

**File:** `src/components/header.tsx:13-19`

The empty `catch {}` block is intentional (unauthenticated users), but when auth infrastructure fails (Supabase down, env vars missing), the header silently renders the full nav without profile/admin access. This is acceptable UX, but the comment should note that middleware handles session refresh — otherwise future maintainers may add logic here by mistake.

---

### 5. `LanguageDropdown`: Cookie set without `HttpOnly`, on client side (suggestion)

**File:** `src/components/language-dropdown.tsx:31`

```ts
document.cookie = `locale=${code};path=/;max-age=${365 * 24 * 60 * 60};SameSite=Lax;Secure`;
```

Locale is not a sensitive value, so client-side cookie write is acceptable here. However:
- `Secure` flag is hardcoded — this will silently fail in local `http://` development (cookie won't be set). Local testing will have broken locale switching.
- No validation on `code` before writing. The value comes from `LOCALES` const, so it's safe now, but the pattern is fragile if `LOCALES` is ever extended dynamically.

---

### 6. `NavLinks`: Active state detection by exact `pathname` match is fragile for localized routes (suggestion)

**File:** `src/components/nav-links.tsx:20`

```ts
const isActive = pathname === href;
```

Works correctly today because routing is not locale-prefixed (cookie-based locale). If the project ever migrates to path-based locale routing (e.g., `/en/awards`), the exact match will silently break all active states. Worth noting as a future risk.

---

## Low Priority

### 7. `AwardCard`: `image` prop accepted in interface but never used (suggestion)

**File:** `src/components/award-card.tsx:8,18`

The `AwardCardProps` interface declares `image: string`, and `AwardsSection` passes `item.image`, but `AwardCard` destructures it away (not in destructure list on line 13-18) and always renders `/images/award-bg.png` hardcoded. The dead prop creates confusion: callers think they control the image but they don't. Either remove the prop or use it.

---

### 8. `CountdownTimer`: Interval updates every 60 seconds but initial render shows stale time until first tick (suggestion)

**File:** `src/components/countdown-timer.tsx:44-52`

The `useEffect` correctly calls `calculateTimeLeft` immediately on mount (line 45) then starts the interval. This is correct. However, there's a brief SSR/hydration window where the initial state (`{ days: 0, hours: 0, minutes: 0 }`) renders before `useEffect` fires. The `suppressHydrationWarning` on lines 68 and 71 patches the mismatch correctly, but it means SEO crawlers and users with JS disabled see `00:00:00`. If SEO matters for this page, a server-side initial value would be better.

---

### 9. `KudosSection`: Background image uses `fill` without explicit container dimensions (suggestion)

**File:** `src/components/kudos-section.tsx:12-17`

```tsx
<Image src="/images/kudos-bg.png" alt="" fill className="object-cover" />
```

The parent `<div>` has `relative` and `rounded-2xl overflow-hidden` but no explicit height. The height is derived from the content inside. This is fine in practice, but `fill` images require the parent to have `position: relative` AND a determined height. If the inner content collapses (e.g., translation missing), the background image will also collapse to 0 height.

---

### 10. `RootFurtherContent`: `blockquote` contains both English and Vietnamese text simultaneously (suggestion)

**File:** `src/components/root-further-content.tsx:35-42`

```tsx
<blockquote>
    <p>{t("rootFurther.quote")}</p>      {/* "A tree with deep roots..." */}
    <p>{t("rootFurther.quoteVi")}</p>    {/* Vietnamese: "(Cây sâu bén rễ...)" in VI, "(English Proverb)" in EN */}
```

In the EN locale, `quoteVi` shows `(English Proverb)` — the field is repurposed as an attribution in EN. In VI locale it shows the Vietnamese translation of the quote. This is intentional per the design, but the key name `quoteVi` is misleading for EN readers. Minor semantic issue only.

---

## Edge Cases Found

### E1. `countdown-timer.tsx`: No "event passed" visual state

When `diff <= 0`, all zeros are shown, which is indistinguishable from the "env var not set" state. Consider a distinct "Event is live!" or "Event has ended" message when `diff <= 0` and `targetDate` is valid.

### E2. `awards-section.tsx`: Zero items state

If `awards.items` is an empty array or missing from translations, the grid renders empty with no fallback message. Acceptable for production with a controlled translation file, but brittle.

### E3. `header.tsx`: `variant="simple"` still renders `LanguageDropdown`

The `LanguageDropdown` always renders regardless of variant. This is likely intentional (login page still has language switcher), but worth confirming against the design spec. The login page spec shows the language switcher in the header, so this appears correct.

### E4. `profile-dropdown.tsx`: Menu accessible to unauthenticated users

The `ProfileDropdown` is rendered with `isAdmin={false}` for all users, including unauthenticated ones. An unauthenticated user clicking the profile icon will see Profile and Logout options. Clicking Profile navigates to `/profile` (future 404). Clicking Logout calls `signOut()` on an unauthenticated session — this is safe (Supabase handles it gracefully), but showing a profile button to unauthenticated users is odd UX. This is likely acceptable given auth middleware enforces login, but worth flagging.

---

## Positive Observations

- **Security: admin role read exclusively from `app_metadata` server-side** — correct. `user_metadata` (client-writable) is never used for authorization.
- **Server/client split is correct** — `Header` is async server component, only interactive sub-components are marked `"use client"`. No unnecessary client bundles.
- **Effect cleanup is correct** — all `addEventListener` calls in dropdowns have matching `removeEventListener` in cleanup functions.
- **`suppressHydrationWarning` is scoped narrowly** — only on the countdown value spans, not on the whole component.
- **Cookie-based locale** is validated against `VALID_LOCALES` allowlist in `request.ts` before use — no injection risk.
- **`WidgetButton` effect gating on `open`** — event listeners are only attached when the widget is open, reducing listener overhead.
- **i18n keys are fully consistent** — every `t("key")` call has a corresponding entry in both `en/homepage.json` and `vi/homepage.json`. No missing key warnings expected at runtime.
- **`AwardCard` accessibility** — `aria-hidden` on the decorative arrow icon, `alt=""` on decorative images throughout.

---

## Recommended Actions

1. **(High)** `hero-section.tsx`: Guard against missing `NEXT_PUBLIC_EVENT_START_TIME` — render a placeholder instead of silently showing `00:00:00`.
2. **(High)** `awards-section.tsx`: Add `Array.isArray()` guard after `t.raw()` before mapping.
3. **(Medium)** `profile-dropdown.tsx`: Wrap `handleLogout` in try/catch; only redirect on success.
4. **(Low)** `award-card.tsx`: Remove unused `image` prop from interface and `AwardsSection` call site, or wire it up.
5. **(Low)** `language-dropdown.tsx`: Remove hardcoded `Secure` flag or make it conditional on `location.protocol`.

---

## Metrics

- **Type coverage:** High — no `any` types used; one unsafe cast via `t.raw()` (issue #2)
- **Test coverage:** 0% — no tests exist for new components (out of scope for this review)
- **Linting issues:** Not run; code style is consistent throughout

---

## Unresolved Questions

- Should unauthenticated users see the `ProfileDropdown` at all, or should the header hide it when there is no active session? (Auth middleware likely guards the page, but worth confirming.)
- Is the `image` field in `AwardItem` reserved for future dynamic award thumbnails, or a dead prop to be removed?
- Is `Secure` cookie flag intentionally hardcoded (assuming prod-only HTTPS), or should local dev be handled?
