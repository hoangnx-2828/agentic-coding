"use client";

import { useState } from "react";

interface AddLinkPopoverProps {
  labels: { title: string; text: string; url: string; cancel: string; save: string };
  onSave: (text: string, url: string) => void;
  onClose: () => void;
}

/** "Add link" popover — Figma "Addlink Box" (OyDLDuSGEa). */
export default function AddLinkPopover({ labels, onSave, onClose }: AddLinkPopoverProps) {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const input = "w-full rounded-lg border border-[#D9CBA6] bg-white px-3 py-2 text-sm text-[#1a1a1a] focus:border-[#C8A64B] focus:outline-none";

  return (
    <div
      // Anchored to the toolbar's right edge, below it. w = min(380px, toolbar
      // width) so it fits inside the card on every viewport instead of spilling.
      className="absolute right-0 top-full z-40 mt-2 w-[min(380px,100%)] rounded-2xl bg-[#FCF5E0] p-5 shadow-xl ring-1 ring-[#D9CBA6]"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      <h3 className="text-lg font-bold text-[#1a1a1a]">{labels.title}</h3>
      <label className="mt-3 block text-sm font-bold text-[#1a1a1a]">{labels.text}</label>
      <input value={text} onChange={(e) => setText(e.target.value)} className={`mt-1 ${input}`} />
      <label className="mt-3 block text-sm font-bold text-[#1a1a1a]">{labels.url}</label>
      <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" className={`mt-1 ${input}`} />
      <div className="mt-4 grid grid-cols-[1fr_2fr] gap-3">
        <button type="button" onClick={onClose} className="flex items-center justify-center gap-2 rounded-lg border border-[#1a1a1a] px-4 py-2 text-sm font-bold text-[#1a1a1a]">
          {labels.cancel} ✕
        </button>
        <button
          type="button"
          onClick={() => { if (url.trim()) onSave(text.trim() || url.trim(), url.trim()); }}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#FCE38A] px-4 py-2 text-sm font-bold text-[#1a1a1a] hover:brightness-95"
        >
          {labels.save} 🔗
        </button>
      </div>
    </div>
  );
}
