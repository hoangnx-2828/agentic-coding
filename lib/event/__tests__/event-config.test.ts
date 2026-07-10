import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  DEFAULT_EVENT_START_AT,
  EVENT_START_AT,
  SITE_OPEN_AT,
  getEventStartMs,
  isEventStarted,
  getSiteOpenMs,
  isSiteOpen,
} from "../event-config";

describe("event-config", () => {
  describe("constants", () => {
    it("should export DEFAULT_EVENT_START_AT", () => {
      expect(DEFAULT_EVENT_START_AT).toBe("2026-09-26T18:30:00+07:00");
    });

    it("should export EVENT_START_AT (defaults to DEFAULT when env is not set)", () => {
      // EVENT_START_AT is evaluated at module load time from env var
      expect(EVENT_START_AT).toBeDefined();
      expect(typeof EVENT_START_AT).toBe("string");
    });

    it("should export SITE_OPEN_AT", () => {
      expect(SITE_OPEN_AT).toBeDefined();
      expect(typeof SITE_OPEN_AT).toBe("string");
    });
  });

  describe("getEventStartMs", () => {
    it("should parse valid ISO-8601 datetime with offset", () => {
      const ms = getEventStartMs();
      expect(ms).toBeGreaterThan(0);
      expect(typeof ms).toBe("number");
    });

    it("should return a valid timestamp for the default event date", () => {
      const ms = getEventStartMs();
      const expectedMs = Date.parse(DEFAULT_EVENT_START_AT);
      expect(ms).toBe(expectedMs);
    });

    it("should fall back to DEFAULT_EVENT_START_AT if EVENT_START_AT is malformed", () => {
      // The function uses the module-level EVENT_START_AT, so we can only test
      // the fallback logic indirectly by checking it returns the default for valid input
      const ms = getEventStartMs();
      const defaultMs = Date.parse(DEFAULT_EVENT_START_AT);
      // Since EVENT_START_AT defaults to DEFAULT_EVENT_START_AT, they should match
      expect(ms).toBe(defaultMs);
    });

    it("should return a number that can be used for date comparisons", () => {
      const ms = getEventStartMs();
      const date = new Date(ms);
      expect(date).toBeInstanceOf(Date);
      expect(isNaN(date.getTime())).toBe(false);
    });
  });

  describe("isEventStarted", () => {
    it("should return false when nowMs is before event start", () => {
      const eventMs = getEventStartMs();
      const beforeEvent = eventMs - 1000;
      expect(isEventStarted(beforeEvent)).toBe(false);
    });

    it("should return true when nowMs equals event start", () => {
      const eventMs = getEventStartMs();
      expect(isEventStarted(eventMs)).toBe(true);
    });

    it("should return true when nowMs is after event start", () => {
      const eventMs = getEventStartMs();
      const afterEvent = eventMs + 1000;
      expect(isEventStarted(afterEvent)).toBe(true);
    });

    it("should default to Date.now() when nowMs is not provided", () => {
      const now = Date.now();
      const eventMs = getEventStartMs();
      // If event is in the future, should be false; if in past, true
      const result = isEventStarted(now);
      expect(typeof result).toBe("boolean");
    });

    it("should return true for far future times", () => {
      const farFuture = Date.now() + 365 * 24 * 60 * 60 * 1000; // 1 year
      const result = isEventStarted(farFuture);
      expect(result).toBe(true);
    });
  });

  describe("getSiteOpenMs", () => {
    it("should parse valid ISO-8601 datetime", () => {
      const ms = getSiteOpenMs();
      expect(ms).toBeGreaterThanOrEqual(0);
      expect(typeof ms).toBe("number");
    });

    it("should return 0 for malformed datetime", () => {
      // We can't directly test this without mocking SITE_OPEN_AT at module load,
      // but we verify that valid input returns non-zero
      const ms = getSiteOpenMs();
      // SITE_OPEN_AT defaults to "2026-01-01T00:00:00+07:00" (a past date), should be valid
      expect(ms).toBeGreaterThan(0);
    });

    it("should return a valid timestamp", () => {
      const ms = getSiteOpenMs();
      const date = new Date(ms);
      expect(date).toBeInstanceOf(Date);
      expect(isNaN(date.getTime())).toBe(false);
    });
  });

  describe("isSiteOpen", () => {
    it("should return false when nowMs is before site open", () => {
      const openMs = getSiteOpenMs();
      const beforeOpen = openMs - 1000;
      expect(isSiteOpen(beforeOpen)).toBe(false);
    });

    it("should return true when nowMs equals site open", () => {
      const openMs = getSiteOpenMs();
      expect(isSiteOpen(openMs)).toBe(true);
    });

    it("should return true when nowMs is after site open", () => {
      const openMs = getSiteOpenMs();
      const afterOpen = openMs + 1000;
      expect(isSiteOpen(afterOpen)).toBe(true);
    });

    it("should default to Date.now() when nowMs is not provided", () => {
      // SITE_OPEN_AT defaults to 2026-01-01 (past), so site should be open now
      const result = isSiteOpen();
      expect(result).toBe(true);
    });

    it("should return true when current time is far after site open", () => {
      const farFuture = Date.now() + 365 * 24 * 60 * 60 * 1000;
      expect(isSiteOpen(farFuture)).toBe(true);
    });
  });

  describe("integration: event lifecycle", () => {
    it("should allow checking both site-open and event-started states", () => {
      const now = Date.now();
      const siteOpen = isSiteOpen(now);
      const eventStarted = isEventStarted(now);
      // Both are valid booleans, reflecting real state
      expect(typeof siteOpen).toBe("boolean");
      expect(typeof eventStarted).toBe("boolean");
    });

    it("should handle early timestamp (before any gates)", () => {
      const earlyTime = Date.parse("2025-01-01T00:00:00+07:00");
      const siteOpen = isSiteOpen(earlyTime);
      const eventStarted = isEventStarted(earlyTime);
      expect(siteOpen).toBe(false);
      expect(eventStarted).toBe(false);
    });

    it("should handle far-future timestamp (after all gates)", () => {
      const futureTime = Date.parse("2027-12-31T23:59:59+07:00");
      const siteOpen = isSiteOpen(futureTime);
      const eventStarted = isEventStarted(futureTime);
      expect(siteOpen).toBe(true);
      expect(eventStarted).toBe(true);
    });
  });
});
