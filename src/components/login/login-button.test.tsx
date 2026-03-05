import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockSignInWithOAuth = vi.fn();

vi.mock("@/libs/supabase/client", () => ({
	createClient: () => ({
		auth: { signInWithOAuth: mockSignInWithOAuth },
	}),
}));

import { LoginButton } from "./login-button";

function getButton() {
	return screen.getByRole("button");
}

describe("LoginButton", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockSignInWithOAuth.mockResolvedValue({ error: null });
	});

	afterEach(() => {
		cleanup();
	});

	it("ボタンを表示する", () => {
		render(<LoginButton redirectTo="/" />);
		expect(getButton()).toBeInTheDocument();
		expect(getButton()).toHaveTextContent("LOGIN With Google");
	});

	it("クリックで signInWithOAuth を呼び出す", () => {
		render(<LoginButton redirectTo="/dashboard" />);
		fireEvent.click(getButton());

		expect(mockSignInWithOAuth).toHaveBeenCalledWith(
			expect.objectContaining({
				provider: "google",
				options: expect.objectContaining({
					redirectTo: expect.stringContaining("/auth/callback"),
				}),
			}),
		);
	});

	it("redirectTo が callback URL に含まれる", () => {
		render(<LoginButton redirectTo="/my-page" />);
		fireEvent.click(getButton());

		const callArgs = mockSignInWithOAuth.mock.calls[0][0];
		expect(callArgs.options.redirectTo).toContain(encodeURIComponent("/my-page"));
	});

	it("クリック後 isLoading で disabled になる", () => {
		render(<LoginButton redirectTo="/" />);
		fireEvent.click(getButton());

		expect(getButton()).toBeDisabled();
		expect(getButton()).toHaveAttribute("aria-busy", "true");
		expect(getButton()).toHaveAttribute("aria-disabled", "true");
	});

	it("error props でエラーメッセージを表示する", () => {
		render(<LoginButton redirectTo="/" error="auth_error" errorDescription="Something failed" />);
		expect(screen.getByRole("alert")).toHaveTextContent("Something failed");
	});

	it("次のクリックでエラーをクリアする", () => {
		render(<LoginButton redirectTo="/" error="auth_error" errorDescription="Something failed" />);
		expect(screen.getByRole("alert")).toBeInTheDocument();

		fireEvent.click(getButton());

		expect(screen.queryByRole("alert")).not.toBeInTheDocument();
	});
});
