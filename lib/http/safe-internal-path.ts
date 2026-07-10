/**
 * True when `p` is a safe SAME-ORIGIN relative path to redirect to.
 *
 * Requires a single leading "/" NOT followed by "/" or "\". This rejects the
 * two open-redirect payloads that a naive `startsWith("/")` lets through:
 *   - protocol-relative  "//evil.com"  (browsers treat it as absolute)
 *   - backslash          "/\evil.com"  (browsers normalise "\" → "/" → "//evil.com")
 *
 * Used everywhere a user-supplied `next`/`from` is echoed back into a redirect.
 */
export function isSafeInternalPath(p: string | null | undefined): p is string {
  return typeof p === "string" && /^\/(?![/\\])/.test(p);
}
