import { describe, expect, it } from "vitest";
import { validateRedirect } from "./validate-redirect";

describe("validateRedirect", () => {
	it("/ で始まる内部パスを許可する", () => {
		expect(validateRedirect("/dashboard")).toBe("/dashboard");
		expect(validateRedirect("/some/nested/path")).toBe("/some/nested/path");
		expect(validateRedirect("/")).toBe("/");
	});

	it("http:// で始まる外部URLを拒否しデフォルト / を返す", () => {
		expect(validateRedirect("http://evil.com")).toBe("/");
		expect(validateRedirect("https://evil.com/path")).toBe("/");
	});

	it("// で始まるプロトコル相対URLを拒否する", () => {
		expect(validateRedirect("//evil.com")).toBe("/");
	});

	it("javascript: スキームを拒否する", () => {
		expect(validateRedirect("javascript:alert(1)")).toBe("/");
	});

	it("255文字を超えるパスを拒否する", () => {
		const longPath = "/" + "a".repeat(255);
		expect(validateRedirect(longPath)).toBe("/");
	});

	it("255文字以内のパスを許可する", () => {
		const validPath = "/" + "a".repeat(254);
		expect(validateRedirect(validPath)).toBe(validPath);
	});

	it("空文字列の場合デフォルト / を返す", () => {
		expect(validateRedirect("")).toBe("/");
	});

	it("undefined の場合デフォルト / を返す", () => {
		expect(validateRedirect(undefined)).toBe("/");
	});

	it("null の場合デフォルト / を返す", () => {
		expect(validateRedirect(null as unknown as string)).toBe("/");
	});

	it("/ で始まらない相対パスを拒否する", () => {
		expect(validateRedirect("dashboard")).toBe("/");
		expect(validateRedirect("../secret")).toBe("/");
	});
});
