"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { COLLECTIBLE_ICONS } from "@/lib/i18n/dictionaries/rules-content";
import { giftByKey } from "@/lib/kudos/btc-gifts";
import SparkleSwirl from "./sparkle-swirl";
import SecretBoxAura from "./secret-box-aura";
import type { Locale } from "@/lib/i18n/config";
import type { OpenSecretBoxResult } from "@/app/kudos/secret-box-actions";

interface SecretBoxButtonProps {
  openLabel: string;
  title: string;
  /** Heading for the BTC-gift reveal (collection completed). */
  giftTitle: string;
  hint: string;
  remainingLabel: string;
  count: number;
  locale: Locale;
  /** Server action: opens one box and returns the revealed icon (+gift when the set completes). */
  openAction: () => Promise<OpenSecretBoxResult>;
}

/**
 * "Open Secret Box" — flow rebuilt from the design video: golden sparkles
 * swirl above the idle box; clicking wobbles the box, the lid lifts and a
 * burst of light floods the frame, then the icon (or the BTC gift, when the
 * collection completes) pops in.
 */
export default function SecretBoxButton({ openLabel, title, giftTitle, hint, remainingLabel, count, locale, openAction }: SecretBoxButtonProps) {
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState<string | null>(null);
  const [gift, setGift] = useState<{ key: string; image: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const revealedIcon = COLLECTIBLE_ICONS.find((i) => i.key === revealed);
  const giftInfo = giftByKey(gift?.key);

  const openBox = () => {
    if (spinning || revealed || count <= 0) return;
    setSpinning(true);
    startTransition(async () => {
      const [result] = await Promise.all([
        openAction(),
        // Let the spin play out before revealing (design: box spins open).
        new Promise((r) => setTimeout(r, 1400)),
      ]);
      setSpinning(false);
      if (result.icon) {
        setRevealed(result.icon);
        setGift(result.gift ?? null);
        setError(null);
      } else {
        setError(result.error ?? "error");
      }
    });
  };

  const close = () => {
    setOpen(false);
    setSpinning(false);
    setRevealed(null);
    setGift(null);
    setError(null);
  };

  const heading = gift ? giftTitle : title;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 w-full rounded-lg bg-[#FCE38A] py-3 font-bold text-[#1a1a1a] hover:brightness-95"
      >
        {openLabel} 🎁
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={close}
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-[#0B0F12] p-6 ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-center text-lg font-extrabold uppercase leading-snug tracking-wide text-[#FFD98A]">
                {heading}
              </h2>
              <button type="button" aria-label="Close" onClick={close} className="text-white/70 hover:text-white">
                ✕
              </button>
            </div>

            {gift && giftInfo ? (
              // BTC gift reveal — physical prize on the gold podium.
              <div className="animate-reveal-pop mt-4 flex flex-col items-center gap-4">
                <Image src={giftInfo.image} alt={giftInfo[locale]} width={520} height={540} unoptimized className="h-auto w-full rounded-xl" />
                <p className="text-2xl font-extrabold text-[#FFD98A]">{giftInfo[locale]}</p>
              </div>
            ) : revealedIcon ? (
              // Collectible icon reveal.
              <div className="animate-reveal-pop mt-4 flex flex-col items-center gap-4 py-6">
                <Image
                  src={`/kudos/icons/${revealedIcon.key}.png`}
                  alt={revealedIcon.label}
                  width={160}
                  height={160}
                  unoptimized
                  className="h-40 w-40 rounded-full object-cover shadow-lg ring-2 ring-[#FFD98A]/60"
                />
                <p className="text-lg font-extrabold uppercase tracking-wide text-[#FFD98A]">{revealedIcon.label}</p>
              </div>
            ) : (
              <>
                <p className="mt-3 text-center text-sm font-bold text-white">{hint}</p>
                <button
                  type="button"
                  onClick={openBox}
                  disabled={spinning || count <= 0}
                  className="relative mt-4 block w-full overflow-hidden rounded-xl disabled:cursor-default"
                >
                  <Image
                    src={spinning ? "/kudos/secret-box-opening.jpg" : "/kudos/secret-box-closed.jpg"}
                    alt=""
                    width={560}
                    height={560}
                    unoptimized
                    className={`h-auto w-full ${spinning ? "animate-box-wobble" : "animate-box-idle"}`}
                  />
                  {/* Idle: podium light spins + two golden comets orbit the box
                      (SecretBoxAura). Both states keep the rising sparkle ribbon. */}
                  {spinning ? null : <SecretBoxAura />}
                  <SparkleSwirl intense />
                  {spinning ? (
                    // Light burst from the box mouth as the lid lifts.
                    <span
                      className="animate-box-flash pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,246,215,0.95) 0%, rgba(255,203,90,0.75) 40%, rgba(255,180,60,0) 70%)",
                      }}
                      aria-hidden
                    />
                  ) : null}
                </button>
                {error ? (
                  <p className="mt-3 text-center text-sm font-medium text-red-400">{error === "no-box" ? "—" : error}</p>
                ) : null}
              </>
            )}

            <p className="mt-4 flex items-baseline justify-center gap-2 text-center text-sm font-bold text-white">
              {remainingLabel}
              <span className="text-3xl font-extrabold text-[#FFD98A]">{count.toString().padStart(2, "0")}</span>
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
