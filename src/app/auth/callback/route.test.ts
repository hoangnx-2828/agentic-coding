import { beforeEach, describe, expect, it, vi } from "vitest";

const mockExchangeCodeForSession = vi.fn();
const mockCreateClient = vi.fn();

vi.mock("@/libs/supabase/server", () => ({
	createClient: () => mockCreateClient(),
}));

vi.mock("@/utils/validate-redirect", async () => {
	const actual = await vi.importActual<typeof import("@/utils/validate-redirect")>("@/utils/validate-redirect");
	return actual;
});

describe("GET /auth/callback", () => {
	beforeEach(() => {
		vi.resetModules();
		vi.clearAllMocks();

		mockCreateClient.mockResolvedValue({
			auth: { exchangeCodeForSession: mockExchangeCodeForSession },
		});
	});

	async function callCallback(searchParams: Record<string, string>, host = "localhost:3000") {
		const { GET } = await import("./route");
		const url = new URL("http://localhost:3000/auth/callback");
		for (const [key, value] of Object.entries(searchParams)) {
			url.searchParams.set(key, value);
		}
		const request = new Request(url.toString(), {
			headers: new Headers({ "x-forwarded-host": host }),
		});
		return GET(request);
	}

	it("code パラメータで exchangeCodeForSession を呼び出す", async () => {
		mockExchangeCodeForSession.mockResolvedValue({ error: null });

		await callCallback({ code: "test-code", next: "/" });

		expect(mockExchangeCodeForSession).toHaveBeenCalledWith("test-code");
	});

	it("成功時に next パラメータへリダイレクトする", async () => {
		mockExchangeCodeForSession.mockResolvedValue({ error: null });

		const response = await callCallback({ code: "test-code", next: "/dashboard" });

		expect(response.status).toBe(307);
		const location = response.headers.get("location")!;
		expect(new URL(location).pathname).toBe("/dashboard");
	});

	it("next 未指定時に / へリダイレクトする", async () => {
		mockExchangeCodeForSession.mockResolvedValue({ error: null });

		const response = await callCallback({ code: "test-code" });

		expect(response.status).toBe(307);
		const location = response.headers.get("location")!;
		expect(new URL(location).pathname).toBe("/");
	});

	it("code なしの場合 /login?error=... にリダイレクトする", async () => {
		const response = await callCallback({});

		expect(response.status).toBe(307);
		const location = response.headers.get("location")!;
		const redirectUrl = new URL(location);
		expect(redirectUrl.pathname).toBe("/login");
		expect(redirectUrl.searchParams.get("error")).toBe("auth_error");
	});

	it("exchangeCodeForSession 失敗時に /login?error=... にリダイレクトする", async () => {
		mockExchangeCodeForSession.mockResolvedValue({
			error: { message: "Invalid code" },
		});

		const response = await callCallback({ code: "bad-code" });

		expect(response.status).toBe(307);
		const location = response.headers.get("location")!;
		const redirectUrl = new URL(location);
		expect(redirectUrl.pathname).toBe("/login");
		expect(redirectUrl.searchParams.get("error")).toBe("auth_error");
		expect(redirectUrl.searchParams.get("error_description")).toBe("Invalid code");
	});

	it("x-forwarded-host で origin を解決する", async () => {
		mockExchangeCodeForSession.mockResolvedValue({ error: null });

		const response = await callCallback({ code: "test-code" }, "example.com");

		const location = response.headers.get("location")!;
		expect(location).toContain("example.com");
	});
});
