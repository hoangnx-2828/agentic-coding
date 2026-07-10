"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

export interface SpotlightName {
  name: string;
  count: number;
}

export interface SpotlightEvent {
  time: string;
  name: string;
}

interface SpotlightBoardLabels {
  search: string;
  kudosUnit: string;
  eventSuffix: string;
}

interface SpotlightBoardProps {
  total: number;
  names: SpotlightName[];
  events: SpotlightEvent[];
  labels: SpotlightBoardLabels;
}

/** Diacritic-insensitive fold, mirrors recipient-search-dropdown's `fold()`. */
const DIACRITIC_START = 0x0300;
const DIACRITIC_END = 0x036f;
const isDiacriticMark = (code: number) => code >= DIACRITIC_START && code <= DIACRITIC_END;
const fold = (s: string) =>
  s
    .normalize("NFD")
    .split("")
    .filter((ch) => !isDiacriticMark(ch.codePointAt(0) ?? 0))
    .join("")
    .replace(/đ/gi, "d")
    .toLowerCase();

const CONSTELLATION_DOTS = 24;
const CONSTELLATION_LINES = 14;
/** Chip count grows with the number of distinct names, so the cloud packs
 *  tighter (smaller font + gap) as more Sunners appear, and stays airy when few. */
const cloudTargetFor = (distinct: number) => Math.min(64, Math.max(distinct * 2, 24));

function ConstellationDecoration() {
  const dots = Array.from({ length: CONSTELLATION_DOTS }, (_, i) => ({
    cx: `${(i * 137) % 100}%`,
    cy: `${(i * 89) % 100}%`,
    r: 1 + (i % 2),
  }));
  const lines = Array.from({ length: CONSTELLATION_LINES }, (_, i) => {
    const a = dots[i % dots.length];
    const b = dots[(i * 3 + 5) % dots.length];
    return { x1: a.cx, y1: a.cy, x2: b.cx, y2: b.cy };
  });

  return (
    <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden>
      {lines.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="white" strokeOpacity={0.15} />
      ))}
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="white" />
      ))}
    </svg>
  );
}

interface CloudEntry {
  key: string;
  name: string;
  count: number;
}

/**
 * Deterministic pseudo-random in [0,1) from an integer seed. Uses integer-only
 * math (Math.imul) so server and client produce byte-identical values — no
 * hydration mismatch (unlike Math.sin/Math.random).
 */
const rand = (seed: number) => {
  let h = Math.imul(seed ^ 0x9e3779b9, 2654435761);
  h = Math.imul(h ^ (h >>> 15), 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
};

/** Repeat the names to fill the cloud; the flex-wrap layout positions them. */
function buildCloudEntries(names: SpotlightName[]): CloudEntry[] {
  if (names.length === 0) return [];
  const target = cloudTargetFor(names.length);
  const repeats = Math.max(1, Math.ceil(target / names.length));
  const flat: SpotlightName[] = [];
  for (let r = 0; r < repeats; r++) flat.push(...names);
  return flat.slice(0, target).map((n, i) => ({ key: `${n.name}-${i}`, name: n.name, count: n.count }));
}

export default function SpotlightBoard({ total, names, events, labels }: SpotlightBoardProps) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded]);

  const cloudEntries = useMemo(() => buildCloudEntries(names), [names]);
  const maxCount = useMemo(() => Math.max(1, ...names.map((n) => n.count)), [names]);
  const foldedQuery = fold(query.trim());
  const defaultHighlight = names[0]?.name ?? null;

  // Dynamic density: few names → airy (big font + wide gap); many names → the
  // gap tightens and the font shrinks so everything still fits comfortably.
  const density = Math.min(1, Math.max(0, (cloudEntries.length - 24) / 48)); // 0 (≤24) → 1 (≥72)
  const gapX = Math.round(40 - density * 23); // 40 → 17 px
  const gapY = Math.round(26 - density * 12); // 26 → 14 px
  const fontMin = 13 - density * 3; // 13 → 10 px
  const fontMax = 25 - density * 9; // 25 → 16 px

  const visibleEvents = events.slice(0, 6);

  return (
    <>
      {expanded ? (
        <div
          className="fixed inset-0 z-[59] bg-black/70"
          onClick={() => setExpanded(false)}
          aria-hidden
        />
      ) : null}
      <div
        className={
          expanded
            ? "fixed inset-3 z-[60] overflow-hidden rounded-[28px] ring-1 ring-[#FFD98A]/40 bg-[#050D14]"
            : "relative min-h-[560px] overflow-hidden rounded-[28px] ring-1 ring-[#FFD98A]/40 bg-[#050D14]"
        }
      >
        <Image src="/keyvisual/kv-hero.jpg" fill className="object-cover object-left opacity-20 select-none" alt="" aria-hidden />
        <div className="absolute inset-0 bg-[#050D14]/60" aria-hidden />
        <ConstellationDecoration />

        <p className="absolute inset-x-0 top-6 z-10 text-center text-4xl font-extrabold tracking-wide text-white sm:text-5xl">
          {total} {labels.kudosUnit}
        </p>

        <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 ring-1 ring-[#FFD98A]/50">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.search}
            className="w-40 bg-transparent text-sm text-white outline-none placeholder:text-white/50"
          />
        </div>

        {/* Word cloud — flex-wrap keeps a uniform horizontal gap (no overlap, even
            spacing), while a per-name vertical wobble (translateY) breaks the row
            baselines so it reads as an organic scatter like Figma — not rigid
            rows. Gap + font both scale with how many names there are. */}
        <div
          className="pointer-events-none absolute inset-0 z-0 flex flex-wrap content-center items-center justify-center px-12 pb-24 pt-24"
          style={{ columnGap: `${gapX}px`, rowGap: `${gapY}px` }}
        >
          {cloudEntries.map((entry, i) => {
            const ratio = entry.count / maxCount;
            const fontSize = fontMin + ratio * (fontMax - fontMin);
            const fontWeight = 500 + Math.round(ratio * 200);
            const opacity = 0.5 + ((i * 17) % 40) / 100;
            const wobble = (rand(i + 7) - 0.5) * gapY * 1.1; // ±~55% of the row gap
            const isMatch = foldedQuery
              ? fold(entry.name).includes(foldedQuery)
              : entry.name === defaultHighlight && i === 0;
            return (
              <span
                key={entry.key}
                className={
                  isMatch
                    ? "whitespace-nowrap leading-none text-[#E8542F] transition-transform"
                    : "whitespace-nowrap leading-none text-white transition-transform"
                }
                style={{
                  fontSize: `${fontSize}px`,
                  fontWeight,
                  opacity: isMatch ? 1 : opacity,
                  transform: `translateY(${wobble.toFixed(2)}px)${isMatch ? " scale(1.1)" : ""}`,
                }}
              >
                {entry.name}
              </span>
            );
          })}
        </div>

        <div className="absolute bottom-4 left-4 z-10 flex w-[430px] max-w-[62%] flex-col gap-1 rounded-xl bg-gradient-to-r from-[#050D14] via-[#050D14]/80 to-transparent p-3">
          {visibleEvents
            .slice()
            .reverse()
            .map((ev, idx) => {
              const fromTop = idx / Math.max(1, visibleEvents.length - 1);
              const rowOpacity = 0.25 + fromTop * 0.75;
              return (
                <p key={`${ev.time}-${ev.name}-${idx}`} className="truncate text-sm" style={{ opacity: rowOpacity }}>
                  <span className="text-white/60">{ev.time}</span>{" "}
                  <b className="text-white">{ev.name}</b>{" "}
                  <span className="text-white/80">{labels.eventSuffix}</span>
                </p>
              );
            })}
        </div>

        <button
          type="button"
          aria-label="expand"
          onClick={() => setExpanded((v) => !v)}
          className="absolute bottom-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </>
  );
}
