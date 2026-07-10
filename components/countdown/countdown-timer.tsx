"use client";

import { useEffect, useState } from "react";
import { LedDigit } from "./led-digit";

type Remaining = { days: number; hours: number; minutes: number; done: boolean };

function remainingFrom(targetMs: number, nowMs: number): Remaining {
  const rem = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(rem / 86_400_000),
    hours: Math.floor(rem / 3_600_000) % 24,
    minutes: Math.floor(rem / 60_000) % 60,
    done: rem === 0,
  };
}

// At least two digits (design), expanding gracefully if days ever exceed 99.
const toDigits = (n: number) => n.toString().padStart(2, "0").split("");

const SIZES = {
  // Prelaunch clock — measured off the design render: tiles 75×116 (23px apart,
  // 60px between groups), 74px digits, 32px labels 35px under the tiles.
  lg: { box: "h-[116px] w-[75px] rounded-xl", digit: "text-[74px]", gap: "gap-[23px]", group: "gap-[60px]", label: "mt-[25px] text-[32px]" },
  // Homepage hero clock — tiles 54×92; labels measured off the design render:
  // cap-height 17px → 24px font, cap top at y576 (8px under the tiles).
  sm: { box: "h-[92px] w-[54px] rounded-lg", digit: "text-[66px]", gap: "gap-1", group: "gap-11", label: "mt-[5px] text-2xl" },
} as const;

function DigitBox({ value, size }: { value: string; size: keyof typeof SIZES }) {
  const s = SIZES[size];
  // Design tile: slate sheen fading downward with a thin warm-gold edge (lg);
  // the homepage hero clock (sm) keeps its flat dark tile per its own design.
  const face =
    size === "lg"
      ? "bg-gradient-to-b from-[#5F6B78] to-[#29323C] ring-1 ring-inset ring-[#B49A5A]/50"
      : "bg-[#20272F] ring-1 ring-inset ring-white/10";
  return (
    <span className={`flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.25)] ${face} ${s.box}`}>
      <LedDigit value={value} sizeClass={s.digit} />
    </span>
  );
}

function Unit({ value, label, size }: { value: number; label: string; size: keyof typeof SIZES }) {
  const s = SIZES[size];
  return (
    <div className="flex flex-col items-start">
      <div className={`flex ${s.gap}`}>
        {toDigits(value).map((d, i) => (
          <DigitBox key={i} value={d} size={size} />
        ))}
      </div>
      <span
        className={`font-bold uppercase tracking-wide text-white ${s.label}`}
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {label}
      </span>
    </div>
  );
}

export interface CountdownTimerProps {
  /** Absolute target instant in ms since epoch (event start). */
  targetMs: number;
  /** Server's `Date.now()` at render — keeps SSR and first client render identical (no hydration flash). */
  initialNowMs: number;
  labels: { days: string; hours: string; minutes: string };
  size?: keyof typeof SIZES;
  /** Fired when the countdown crosses zero (event started) — used to hide the "Coming soon" label. */
  onDone?: (done: boolean) => void;
}

/** Live DAYS / HOURS / MINUTES countdown toward an absolute instant. Updates every second. */
export function CountdownTimer({
  targetMs,
  initialNowMs,
  labels,
  size = "lg",
  onDone,
}: CountdownTimerProps) {
  const [nowMs, setNowMs] = useState(initialNowMs);

  useEffect(() => {
    const tick = () => setNowMs(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const { days, hours, minutes, done } = remainingFrom(targetMs, nowMs);

  useEffect(() => {
    onDone?.(done);
  }, [done, onDone]);

  return (
    <div className={`flex ${SIZES[size].group}`}>
      <Unit value={days} label={labels.days} size={size} />
      <Unit value={hours} label={labels.hours} size={size} />
      <Unit value={minutes} label={labels.minutes} size={size} />
    </div>
  );
}
