import Link from "next/link";

interface KudosPaginationProps {
  page: number;
  totalPages: number;
  /** Current filters, preserved across page changes. */
  tag?: string;
  dep?: string;
}

/** Build /kudos?tag&dep&page#recent, dropping empty params. */
function hrefFor(p: number, tag?: string, dep?: string): string {
  const params = new URLSearchParams();
  if (tag) params.set("tag", tag);
  if (dep) params.set("dep", dep);
  if (p > 1) params.set("page", String(p));
  const q = params.toString();
  return `/kudos${q ? `?${q}` : ""}#recent`;
}

/** Compact page list with ellipses: 1 … (p-1) p (p+1) … last. */
function pageList(page: number, totalPages: number): (number | "…")[] {
  const out: (number | "…")[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1)) {
      out.push(p);
    } else if (out[out.length - 1] !== "…") {
      out.push("…");
    }
  }
  return out;
}

/** Numbered pagination for the ALL KUDOS list (URL-driven, 20/page). */
export default function KudosPagination({ page, totalPages, tag, dep }: KudosPaginationProps) {
  if (totalPages <= 1) return null;
  const cell =
    "flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-bold transition-colors";

  return (
    <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Kudos pages" style={{ fontFamily: "var(--font-montserrat)" }}>
      {page > 1 ? (
        <Link href={hrefFor(page - 1, tag, dep)} aria-label="Previous page" className={`${cell} text-white/70 ring-1 ring-white/15 hover:bg-white/10`}>
          ‹
        </Link>
      ) : (
        <span className={`${cell} cursor-not-allowed text-white/25 ring-1 ring-white/10`} aria-disabled>
          ‹
        </span>
      )}

      {pageList(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className={`${cell} text-white/40`}>
            …
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p, tag, dep)}
            aria-current={p === page ? "page" : undefined}
            className={
              p === page
                ? `${cell} bg-[#FCE38A] text-[#00101A]`
                : `${cell} text-white/70 ring-1 ring-white/15 hover:bg-white/10`
            }
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={hrefFor(page + 1, tag, dep)} aria-label="Next page" className={`${cell} text-white/70 ring-1 ring-white/15 hover:bg-white/10`}>
          ›
        </Link>
      ) : (
        <span className={`${cell} cursor-not-allowed text-white/25 ring-1 ring-white/10`} aria-disabled>
          ›
        </span>
      )}
    </nav>
  );
}
