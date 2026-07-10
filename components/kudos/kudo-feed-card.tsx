"use client";

import { useEffect, useState } from "react";
import type { KudoView } from "@/lib/kudos/kudos-dal";
import type { Locale } from "@/lib/i18n/config";
import KudoPostCard from "./kudo-post-card";

type CardLabels = React.ComponentProps<typeof KudoPostCard>["labels"];

interface KudoFeedCardProps {
  kudo: KudoView;
  labels: CardLabels;
  locale?: Locale;
  canEdit?: boolean;
  /** Characters shown in the list before truncating with "…" (default 200). */
  previewChars?: number;
}

/**
 * A feed/list kudo card: shows a truncated preview and, on click, opens the
 * "View Kudo" popup with the FULL card (untruncated). Matches the design where
 * tapping a kudo surfaces its complete content in a modal.
 */
export default function KudoFeedCard({
  kudo,
  labels,
  locale,
  canEdit = false,
  previewChars = 200,
}: KudoFeedCardProps) {
  const [open, setOpen] = useState(false);

  // Close on Escape and lock background scroll while the popup is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <KudoPostCard
        kudo={kudo}
        labels={labels}
        locale={locale}
        canEdit={canEdit}
        previewChars={previewChars}
        onCardClick={() => setOpen(true)}
      />

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="View Kudo"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="my-8 h-fit w-full max-w-[640px]" onClick={(e) => e.stopPropagation()}>
            {/* Full card: no previewChars → complete message; onClose → "Đóng". */}
            <KudoPostCard
              kudo={kudo}
              labels={labels}
              locale={locale}
              canEdit={canEdit}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
