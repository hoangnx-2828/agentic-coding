import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { renderKudoMessage } from "../render-kudo-message";

/** Render the returned node tree into a container for assertions. */
function show(message: string) {
  return render(<div data-testid="msg">{renderKudoMessage(message)}</div>);
}

describe("renderKudoMessage", () => {
  it("renders plain text unchanged", () => {
    show("Cảm ơn bạn rất nhiều!");
    expect(screen.getByText("Cảm ơn bạn rất nhiều!")).toBeInTheDocument();
  });

  it("renders **bold** as <strong>", () => {
    const { container } = show("great **teamwork** today");
    const strong = container.querySelector("strong");
    expect(strong).toHaveTextContent("teamwork");
  });

  it("renders _italic_ as <em>", () => {
    const { container } = show("stay _humble_ please");
    expect(container.querySelector("em")).toHaveTextContent("humble");
  });

  it("renders ~~strike~~ as <del>", () => {
    const { container } = show("not ~~wrong~~ right");
    expect(container.querySelector("del")).toHaveTextContent("wrong");
  });

  it("renders [text](https url) as a safe anchor", () => {
    const { container } = show("see [docs](https://example.com/x)");
    const a = container.querySelector("a");
    expect(a).toHaveAttribute("href", "https://example.com/x");
    expect(a).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(a).toHaveTextContent("docs");
  });

  it("does NOT create a link for non-http(s) URLs (XSS guard)", () => {
    const { container } = show("[click](javascript:alert(1))");
    expect(container.querySelector("a")).toBeNull();
    // The raw markdown is preserved as literal text instead.
    expect(container).toHaveTextContent("[click](javascript:alert(1))");
  });

  it("renders '- ' lines as a bullet list", () => {
    const { container } = show("- first\n- second");
    const items = container.querySelectorAll("ul > li");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("first");
    expect(items[1]).toHaveTextContent("second");
  });

  it("renders '> ' lines as a blockquote", () => {
    const { container } = show("> a quoted line");
    expect(container.querySelector("blockquote")).toHaveTextContent("a quoted line");
  });

  it("keeps inline marks inside list items", () => {
    const { container } = show("- do **this**");
    expect(container.querySelector("ul li strong")).toHaveTextContent("this");
  });

  it("preserves multi-line paragraphs with <br/>", () => {
    const { container } = show("line one\nline two");
    expect(container.querySelectorAll("br")).toHaveLength(1);
  });
});
