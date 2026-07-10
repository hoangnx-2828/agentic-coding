"use client";

/**
 * Golden sparkle column swirling above the Secret Box (from the design video:
 * a twisting ribbon of glitter rises off the lid while the box waits).
 * Deterministic per-index variance — no Math.random, so SSR/CSR match.
 */
export default function SparkleSwirl({ intense = false }: { intense?: boolean }) {
  const count = intense ? 36 : 22;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[8%] bottom-[45%]" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        // Spread dots around the box mouth; vary phase/amplitude by index.
        const left = 38 + ((i * 7.3) % 26); // 38%..64% — centred column
        const amp = 14 + ((i * 5) % 26); // horizontal sway px
        const dur = (intense ? 1.1 : 2.2) + ((i * 0.13) % 1.2);
        const delay = -((i * 0.37) % dur); // negative → already mid-flight
        const size = 2 + ((i * 3) % 4);
        return (
          <span
            key={i}
            className="animate-swirl-rise absolute bottom-0 rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: i % 3 ? "#FFE9A8" : "#FFC94B",
              boxShadow: "0 0 6px 1px rgba(255, 214, 120, 0.9)",
              ["--amp" as string]: String(amp),
              ["--dur" as string]: `${dur}s`,
              ["--delay" as string]: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
