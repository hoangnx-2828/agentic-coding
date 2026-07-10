import Link from "next/link";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Build the href for a given page number. */
  hrefFor: (page: number) => string;
}

/** Compact page list with ellipses: 1 … (p-1) p (p+1) … last. */
function pageList(page: number, totalPages: number): (number | "…")[] {
  const out: (number | "…")[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1)) out.push(p);
    else if (out[out.length - 1] !== "…") out.push("…");
  }
  return out;
}

const CELL = "flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-bold transition-colors";

/** Reusable numbered pagination (URL-driven). Shared by any paginated list. */
export default function Pagination({ page, totalPages, hrefFor }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Pagination" style={{ fontFamily: "var(--font-montserrat)" }}>
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={`${CELL} text-white/70 ring-1 ring-white/15 hover:bg-white/10`}>
          ‹
        </Link>
      ) : (
        <span className={`${CELL} cursor-not-allowed text-white/25 ring-1 ring-white/10`} aria-disabled>
          ‹
        </span>
      )}

      {pageList(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className={`${CELL} text-white/40`}>
            …
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={p === page ? `${CELL} bg-[#FCE38A] text-[#00101A]` : `${CELL} text-white/70 ring-1 ring-white/15 hover:bg-white/10`}
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={`${CELL} text-white/70 ring-1 ring-white/15 hover:bg-white/10`}>
          ›
        </Link>
      ) : (
        <span className={`${CELL} cursor-not-allowed text-white/25 ring-1 ring-white/10`} aria-disabled>
          ›
        </span>
      )}
    </nav>
  );
}
