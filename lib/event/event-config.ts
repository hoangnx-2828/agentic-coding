/**
 * SAA 2025 event-start configuration for the countdown.
 *
 * The countdown ticks toward this instant (spec: timezone Asia/Ho_Chi_Minh,
 * UTC+7). The value is read from the `NEXT_PUBLIC_EVENT_START_AT` env var as an
 * ISO-8601 string with an explicit offset so the target is absolute regardless
 * of the viewer's local timezone.
 *
 * TODO(event-api): the MoMorph spec (items "0.1" / B1) says the target datetime
 * should come from a backend/config API. Wire that endpoint here and drop the
 * hardcoded default once it exists. The design shows the event on 26/12 at
 * 18h30 — the default below uses 2026 so the countdown stays positive/visible
 * during development (current date is mid-2026).
 */
// Kept within ~3 months of "now" so the countdown shows ≤2-digit days like the
// design mockup. TODO(event-api): replace with the real event datetime.
export const DEFAULT_EVENT_START_AT = "2026-09-26T18:30:00+07:00";

export const EVENT_START_AT =
  process.env.NEXT_PUBLIC_EVENT_START_AT ?? DEFAULT_EVENT_START_AT;

/** Parsed event-start time in ms since epoch (falls back to the default if the env value is malformed). */
export function getEventStartMs(): number {
  const parsed = Date.parse(EVENT_START_AT);
  return Number.isNaN(parsed) ? Date.parse(DEFAULT_EVENT_START_AT) : parsed;
}

/** True once the countdown has reached zero (event has started). */
export function isEventStarted(nowMs: number = Date.now()): boolean {
  return nowMs >= getEventStartMs();
}

/**
 * SITE open time — the prelaunch gate (feature table item 11: before this
 * instant every page redirects to /countdown). Distinct from the EVENT date
 * above. Defaults to the past so the site is open unless explicitly gated via
 * NEXT_PUBLIC_SITE_OPEN_AT. TODO(event-api): fetch from the config API.
 */
export const SITE_OPEN_AT =
  process.env.NEXT_PUBLIC_SITE_OPEN_AT ?? "2026-01-01T00:00:00+07:00";

export function getSiteOpenMs(): number {
  const parsed = Date.parse(SITE_OPEN_AT);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/** True once the prelaunch countdown is over and the site is browsable. */
export function isSiteOpen(nowMs: number = Date.now()): boolean {
  return nowMs >= getSiteOpenMs();
}
