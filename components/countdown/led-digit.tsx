import localFont from "next/font/local";

// DSEG7 Modern — the same LED/7-segment typeface family the design's clock
// tiles use. Ghost "8" behind each digit mimics unlit segments, like the mock.
// The font file lives IN the repo (not node_modules) so the deploy build can
// resolve it without an extra npm dependency. Font: SIL OFL (dseg).
const dseg = localFont({
  src: "./fonts/DSEG7Modern-Regular.woff2",
  display: "swap",
});

export interface LedDigitProps {
  /** A single character, "0"–"9". */
  value: string;
  /** Font-size utility, e.g. "text-[44px]". */
  sizeClass?: string;
}

/** One LED clock digit (DSEG7) with faint unlit segments behind it. */
export function LedDigit({ value, sizeClass = "text-[44px]" }: LedDigitProps) {
  return (
    <span className={`relative leading-none text-white ${dseg.className} ${sizeClass}`} aria-hidden>
      <span className="opacity-[0.14]">8</span>
      <span className="absolute inset-0">{value}</span>
    </span>
  );
}
