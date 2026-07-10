"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface HighlightCarouselProps {
  /** Pre-rendered Kudo cards (server components) — one slide each. */
  items: ReactNode[];
}

/** Page background — the side slides fade into this colour at the edges. */
const BG = "#00101A";
const GAP = 28;
const MAX_SLIDE = 500;
const DURATION = 500;

/**
 * HIGHLIGHT KUDOS carousel. Slides sit side-by-side on a track that slides
 * (animated) to centre the active card; the two neighbouring cards peek on the
 * sides and fade into the page background via left/right gradient masks. The
 * track is triple-buffered so it loops infinitely and always shows both peeks.
 */
export default function HighlightCarousel({ items }: HighlightCarouselProps) {
  const total = items.length;
  // Two-item sets get extra copies: a triple buffer leaves only one click of
  // headroom before the track runs off the end (blank side, loop breaks).
  const copies = total === 2 ? 5 : 3;
  // Start of the middle copy — where the active position lives at rest.
  const mid = Math.floor(copies / 2) * total;
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  // Absolute position in the repeated track; start in the middle copy so both
  // neighbours always exist.
  const [pos, setPos] = useState(mid);
  const [animate, setAnimate] = useState(true);

  // The track container only exists for 2+ items (single-item sets use a
  // plain centred layout). Re-attach the measurement whenever the container
  // (re)mounts — e.g. after a 1-result filter temporarily removed the
  // carousel — or the track stays at width 0 and renders invisible.
  const hasTrack = total >= 2;
  useEffect(() => {
    if (!hasTrack) return;
    const el = containerRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasTrack]);

  // Re-enable the transition on the frame after a silent snap.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  // Filters swap the items in place (no remount) — a position from the old,
  // longer track would strand the view at the new buffer's edge. Re-centre
  // whenever the item count changes. NOTE: key on `total`, not just the
  // derived `mid`: different totals can share a mid (e.g. 2 and 4 both → 4),
  // and a stale position from the larger track can fall out of the smaller
  // track's bounds (blank carousel).
  useEffect(() => {
    setAnimate(false);
    setPos(mid);
  }, [total, mid]);

  if (total === 0) return null;
  if (total === 1) {
    return (
      <div className="flex justify-center">
        <div className="w-full max-w-[500px]">{items[0]}</div>
      </div>
    );
  }

  const rendered = Array.from({ length: copies }, () => items).flat();
  const go = (dir: number) => {
    setAnimate(true);
    // Never step onto the buffer's outermost slides — the centre card must
    // always keep a neighbour on both sides for the infinite-loop illusion.
    setPos((p) => {
      const next = p + dir;
      return next < 1 || next > rendered.length - 2 ? p : next;
    });
  };
  // After the slide settles, jump back into the middle copy with no animation.
  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.propertyName !== "transform") return;
    if (pos < mid || pos >= mid + total) {
      setAnimate(false);
      setPos((((pos % total) + total) % total) + mid);
    }
  };

  const displayIndex = (((pos % total) + total) % total) + 1;
  const slide = Math.min(MAX_SLIDE, Math.max(240, width - 48));
  const step = slide + GAP;
  const translate = width ? width / 2 - pos * step - slide / 2 : 0;

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-black/30 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/50 hover:text-white";

  return (
    <div>
      <div ref={containerRef} className="relative overflow-hidden py-2">
        <div
          className="flex items-stretch"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(${translate}px)`,
            transition: animate ? `transform ${DURATION}ms ease-out` : "none",
            opacity: width ? 1 : 0,
          }}
          onTransitionEnd={onTransitionEnd}
        >
          {rendered.map((item, i) => (
            <div
              key={i}
              className={`shrink-0 transition-opacity duration-500 ${i === pos ? "" : "opacity-80"}`}
              style={{ width: `${slide}px` }}
              aria-hidden={i !== pos}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Edge fades — neighbouring slides melt into the page background. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[24%]"
          style={{ background: `linear-gradient(to right, ${BG} 8%, ${BG}cc 45%, transparent)` }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[24%]"
          style={{ background: `linear-gradient(to left, ${BG} 8%, ${BG}cc 45%, transparent)` }}
          aria-hidden
        />

        {/* Arrows */}
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className={`absolute left-3 top-1/2 z-30 -translate-y-1/2 ${arrow}`}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="Next" onClick={() => go(1)} className={`absolute right-3 top-1/2 z-30 -translate-y-1/2 ${arrow}`}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Pager */}
      <div className="mt-6 flex items-center justify-center gap-4 text-white/70">
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className="transition-colors hover:text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="text-2xl font-extrabold text-[#FFD98A]">
          {displayIndex}
          <span className="text-base font-bold text-white/50">/{total}</span>
        </p>
        <button type="button" aria-label="Next" onClick={() => go(1)} className="transition-colors hover:text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
