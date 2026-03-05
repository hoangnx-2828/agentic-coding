import { NextResponse } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockGetUser = vi.fn();
const mockCreateClient = vi.fn();

vi.mock("@/libs/supabase/middleware", () => ({
	createClient: (...args: unknown[]) => mockCreateClient(...args),
}));

vi.mock("@/utils/validate-redirect", () => ({
	validateRedirect: (url: string) => {
		if (!url || !url.startsWith("/") || url.startsWith("//") || url.length > 255) return "/";
		return url;
	},
}));

function createMockRequest(pathname: string) {
	const url = new URL(`http://localhost:3000${pathname}`);
	return {
		nextUrl: {
			pathname: url.pathname,
			searchParams: url.searchParams,
			clone() {
				return new URL(url.toString());
			},
		},
		headers: new Headers(),
		cookies: {
			getAll: () => [],
			set: vi.fn(),
		},
	};
}

describe("middleware", () => {
	beforeEach(() => {
		vi.resetModules();
		vi.clearAllMocks();

		const mockResponse = NextResponse.next();
		mockCreateClient.mockReturnValue({
			supabase: {
				auth: { getUser: mockGetUser },
			},
			supabaseResponse: mockResponse,
		});
	});

	async function runMiddleware(pathname: string) {
		const { middleware } = await import("./middleware");
		const request = createMockRequest(pathname);
		return middleware(request as never);
	}

	it("supabase.auth.getUser() を呼び出してセッションをリフレッシュする", async () => {
		mockGetUser.mockResolvedValue({ data: { user: { id: "1" } }, error: null });

		await runMiddleware("/dashboard");

		expect(mockGetUser).toHaveBeenCalledOnce();
	});

	it("未認証ユーザーを /login?redirectTo=... にリダイレクトする", async () => {
		mockGetUser.mockResolvedValue({ data: { user: null }, error: { message: "no session" } });

		const response = await runMiddleware("/dashboard");

		expect(response.status).toBe(307);
		const location = response.headers.get("location");
		expect(location).toContain("/login");
		expect(location).toContain("redirectTo=%2Fdashboard");
	});

	it("認証済みユーザーの /login アクセスを / にリダイレクトする", async () => {
		mockGetUser.mockResolvedValue({ data: { user: { id: "1" } }, error: null });

		const response = await runMiddleware("/login");

		expect(response.status).toBe(307);
		const location = response.headers.get("location")!;
		const redirectUrl = new URL(location);
		expect(redirectUrl.pathname).toBe("/");
	});

	it("supabaseResponse を返却する（通常の認証済みリクエスト）", async () => {
		mockGetUser.mockResolvedValue({ data: { user: { id: "1" } }, error: null });

		const response = await runMiddleware("/dashboard");

		expect(response).toBeDefined();
		expect(response.status).toBe(200);
	});
});
