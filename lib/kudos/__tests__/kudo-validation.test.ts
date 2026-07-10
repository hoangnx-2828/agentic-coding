import { describe, it, expect } from "vitest";
import { invalidHashtags } from "../kudo-validation";

describe("invalidHashtags", () => {
  it("accepts 1–5 short string tags", () => {
    expect(invalidHashtags(["a"])).toBe(false);
    expect(invalidHashtags(["a", "b", "c", "d", "e"])).toBe(false);
  });

  it("rejects empty, over-5, over-length, non-array and non-string tags", () => {
    expect(invalidHashtags([])).toBe(true); // empty
    expect(invalidHashtags(["a", "b", "c", "d", "e", "f"])).toBe(true); // > 5
    expect(invalidHashtags(["x".repeat(51)])).toBe(true); // tag too long
    expect(invalidHashtags("notanarray")).toBe(true);
    expect(invalidHashtags([{}])).toBe(true); // non-string element
    expect(invalidHashtags(Array.from({ length: 5000 }, () => "t"))).toBe(true); // flood array
  });
});
