import { describe, it, expect } from "vitest";
import { isSafeInternalPath } from "../safe-internal-path";

describe("isSafeInternalPath", () => {
  it("accepts single-leading-slash internal paths", () => {
    expect(isSafeInternalPath("/")).toBe(true);
    expect(isSafeInternalPath("/profile")).toBe(true);
    expect(isSafeInternalPath("/kudos/write?to=abc")).toBe(true);
  });

  it("rejects the protocol-relative and backslash open-redirect payloads", () => {
    expect(isSafeInternalPath("//evil.com")).toBe(false);
    expect(isSafeInternalPath("/\\evil.com")).toBe(false); // browsers normalise \ → /
  });

  it("rejects absolute URLs and non-string inputs", () => {
    expect(isSafeInternalPath("http://evil.com")).toBe(false);
    expect(isSafeInternalPath("evil.com")).toBe(false);
    expect(isSafeInternalPath("")).toBe(false);
    expect(isSafeInternalPath(null)).toBe(false);
    expect(isSafeInternalPath(undefined)).toBe(false);
  });
});
