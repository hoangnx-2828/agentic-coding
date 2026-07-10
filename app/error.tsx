"use client";

import { useEffect, useMemo } from "react";

const COPY = {
  vi: {
    title: "Đã có lỗi xảy ra",
    body: "Hệ thống gặp sự cố ngoài ý muốn. Bạn hãy thử lại hoặc quay về trang chủ nhé.",
    retry: "Thử lại",
    home: "← Quay lại trang chủ",
  },
  en: {
    title: "Something went wrong",
    body: "An unexpected error occurred. Please try again or head back home.",
    retry: "Try again",
    home: "← Back to home",
  },
} as const;

/**
 * Global error boundary — any uncaught runtime error renders this friendly
 * screen (styled like the 404/403 pages) instead of a raw crash overlay.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("app error boundary:", error);
  }, [error]);

  // Client component — read the locale cookie directly.
  const copy = useMemo(() => {
    const locale = typeof document !== "undefined" && /NEXT_LOCALE=en/.test(document.cookie) ? "en" : "vi";
    return COPY[locale];
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-[#00101A] px-6 text-center">
      <span className="text-6xl" aria-hidden>
        ⚠️
      </span>
      <h1 className="text-4xl font-extrabold text-white">{copy.title}</h1>
      <p className="max-w-md text-base font-medium leading-7 text-white/70">{copy.body}</p>
      <div className="mt-2 flex items-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-[#FFEA9E] px-6 py-3 font-bold text-[#00101A] hover:brightness-95"
        >
          {copy.retry}
        </button>
        <a href="/" className="text-sm font-medium text-white/60 hover:text-white">
          {copy.home}
        </a>
      </div>
    </main>
  );
}
