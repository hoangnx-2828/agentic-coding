import { Fragment, type ReactNode } from "react";

/**
 * Render a Kudo message with the limited markdown the Write-Kudo toolbar emits:
 * inline **bold**, _italic_, ~~strike~~, [text](url); line-level "- " bullets and
 * "> " quotes. Pure, dependency-free and XSS-safe — it builds React nodes only
 * (never innerHTML), and only http(s) links become anchors; anything else stays
 * literal text. Plain messages with no markers render unchanged.
 */

// Inline patterns, tried left-to-right per match. Bold/strike use paired double
// markers; the link form captures text + url separately; italic is single "_".
const INLINE = /\*\*([^*\n]+?)\*\*|~~([^~\n]+?)~~|\[([^\]\n]+?)\]\(([^)\s]+?)\)|_([^_\n]+?)_/g;

function renderInline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) {
      out.push(<strong key={key}>{m[1]}</strong>);
    } else if (m[2] !== undefined) {
      out.push(<del key={key}>{m[2]}</del>);
    } else if (m[3] !== undefined) {
      const url = m[4];
      out.push(
        /^https?:\/\//i.test(url) ? (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            className="font-bold text-[#C24A2B] underline underline-offset-2"
          >
            {m[3]}
          </a>
        ) : (
          // Unsafe/relative URL → keep the raw markdown, never emit a live link.
          `[${m[3]}](${url})`
        ),
      );
    } else if (m[5] !== undefined) {
      out.push(<em key={key}>{m[5]}</em>);
    }
    last = INLINE.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function renderKudoMessage(message: string): ReactNode {
  const lines = message.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let b = 0;

  while (i < lines.length) {
    if (/^- /.test(lines[i])) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2));
      const key = `b${b++}`;
      blocks.push(
        <ul key={key} className="list-disc space-y-1 pl-5">
          {items.map((it, j) => (
            <li key={j}>{renderInline(it, `${key}-${j}`)}</li>
          ))}
        </ul>,
      );
    } else if (/^> /.test(lines[i])) {
      const quoted: string[] = [];
      while (i < lines.length && /^> /.test(lines[i])) quoted.push(lines[i++].slice(2));
      const key = `b${b++}`;
      blocks.push(
        <blockquote key={key} className="border-l-4 border-[#C8A64B] pl-3 italic text-[#5c5647]">
          {quoted.map((q, j) => (
            <p key={j}>{renderInline(q, `${key}-${j}`)}</p>
          ))}
        </blockquote>,
      );
    } else {
      // Consecutive non-block lines form one paragraph, blank lines preserved
      // as <br/> so multi-line messages keep their spacing.
      const para: string[] = [];
      while (i < lines.length && !/^- /.test(lines[i]) && !/^> /.test(lines[i])) para.push(lines[i++]);
      const key = `b${b++}`;
      blocks.push(
        <p key={key}>
          {para.map((line, j) => (
            <Fragment key={j}>
              {renderInline(line, `${key}-${j}`)}
              {j < para.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </p>,
      );
    }
  }

  return <div className="flex flex-col gap-2">{blocks}</div>;
}
