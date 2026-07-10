"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface QuickWidgetProps {
  labels: { quickWidget: string; rules: string; writeKudos: string };
}

const PencilIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Floating quick-action widget — Figma FAB (_hphd32jN2 collapsed / Sv7DFwBw1h expanded).
 * Collapsed: yellow pill. Expanded: "Rules" + "Write KUDOS" action pills + a red close button.
 */
export default function QuickWidget({ labels }: QuickWidgetProps) {
  const [open, setOpen] = useState(false);
  const pill =
    "flex items-center gap-2 rounded-full bg-[#FCE38A] px-5 py-3 text-sm font-bold text-[#1a1a1a] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3" style={{ fontFamily: "var(--font-montserrat)" }}>
      {open ? (
        <>
          <Link href="/rules" className={pill} onClick={() => setOpen(false)}>
            <Image src="/login/logo.png" alt="" width={22} height={20} className="h-5 w-auto" />
            {labels.rules}
          </Link>
          <Link href="/kudos/write" className={pill} onClick={() => setOpen(false)}>
            <PencilIcon />
            {labels.writeKudos}
          </Link>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </>
      ) : (
        <button
          type="button"
          aria-label={labels.quickWidget}
          onClick={() => setOpen(true)}
          className="flex h-16 w-[105px] items-center justify-center gap-1.5 rounded-full bg-[#FFEA9E] text-[#00101A] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
        >
          <PencilIcon />
          <span className="text-lg font-bold text-[#00101A]/50">/</span>
          <Image src="/login/logo.png" alt="" width={26} height={24} className="h-6 w-auto" />
        </button>
      )}
    </div>
  );
}
