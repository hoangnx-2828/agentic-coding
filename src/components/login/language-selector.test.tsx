import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageSelector } from "./language-selector";

describe("LanguageSelector", () => {
	afterEach(() => {
		cleanup();
	});

	it("デフォルトでドロップダウンが閉じている", () => {
		render(<LanguageSelector />);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("aria-expanded", "false");
		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
	});

	it("クリックでドロップダウンが表示される", () => {
		render(<LanguageSelector />);
		fireEvent.click(screen.getByRole("button"));

		expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("listbox")).toBeInTheDocument();
	});

	it("aria-haspopup='listbox' が設定されている", () => {
		render(<LanguageSelector />);
		expect(screen.getByRole("button")).toHaveAttribute("aria-haspopup", "listbox");
	});

	it("言語選択でドロップダウンが閉じる", () => {
		render(<LanguageSelector />);
		fireEvent.click(screen.getByRole("button"));

		const options = screen.getAllByRole("option");
		fireEvent.click(options[0]);

		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
	});

	it("Escape キーでドロップダウンが閉じる", () => {
		render(<LanguageSelector />);
		fireEvent.click(screen.getByRole("button"));
		expect(screen.getByRole("listbox")).toBeInTheDocument();

		fireEvent.keyDown(document, { key: "Escape" });

		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
	});

	it("外側クリックでドロップダウンが閉じる", () => {
		render(<LanguageSelector />);
		fireEvent.click(screen.getByRole("button"));
		expect(screen.getByRole("listbox")).toBeInTheDocument();

		fireEvent.mouseDown(document);

		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
	});
});
