import type { Locale } from "@/lib/i18n/config";
import type { KudosPageStrings } from "@/lib/i18n/dictionaries/kudos-page-content";
import type { MyKudoStats, ActiveCampaign, GiftAwardView } from "@/lib/kudos/kudos-page-dal";
import { giftLabel } from "@/lib/kudos/btc-gifts";
import { Avatar } from "@/components/profile/profile-bits";
import SecretBoxButton from "@/components/profile/secret-box-button";
import type { OpenSecretBoxResult } from "@/app/kudos/secret-box-actions";

interface KudosSidebarProps {
  locale: Locale;
  t: KudosPageStrings;
  sb: { title: string; giftTitle: string; hint: string; remaining: string };
  stats: MyKudoStats;
  campaign: ActiveCampaign | null;
  awards: GiftAwardView[];
  openBoxAction: () => Promise<OpenSecretBoxResult>;
}

const panel = "rounded-2xl bg-[#0B0F12] p-6 ring-1 ring-[#FFD98A]/40";
const statRow = "flex items-center justify-between gap-3 py-2";
const statValue = "text-2xl font-extrabold text-[#FFD98A]";

/** 🔥 x-hearts campaign badge with a hover tooltip naming the active campaign. */
function CampaignBadge({ multiplier, tooltip }: { multiplier: number; tooltip: string }) {
  return (
    <span className="group relative inline-flex">
      <span className="relative inline-flex h-7 w-7 items-center justify-center" aria-hidden>
        <span className="text-xl">🔥</span>
        <span className="absolute -bottom-1 -right-1 rounded-full bg-[#E8542F] px-1 text-[10px] font-extrabold text-white ring-1 ring-[#0B0F12]">
          x{multiplier}
        </span>
      </span>
      <span
        role="tooltip"
        className="invisible absolute bottom-full left-1/2 z-40 mb-2 w-56 -translate-x-1/2 rounded-xl bg-[#00101A] p-3 text-left text-xs leading-5 text-white opacity-0 shadow-2xl ring-1 ring-white/10 transition-opacity duration-150 group-hover:visible group-hover:opacity-100"
      >
        {tooltip}
      </span>
    </span>
  );
}

/** Right rail of the Kudos "All Kudos" section: personal stats + latest gifts. */
export default function KudosSidebar({ locale, t, sb, stats, campaign, awards, openBoxAction }: KudosSidebarProps) {
  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: "var(--font-montserrat)" }}>
      {/* Personal stats + Secret Box */}
      <div className={panel}>
        <div className={statRow}>
          <span className="text-sm font-bold text-white">{t.sideReceived}</span>
          <span className={statValue}>{stats.received}</span>
        </div>
        <div className={statRow}>
          <span className="text-sm font-bold text-white">{t.sideSent}</span>
          <span className={statValue}>{stats.sent}</span>
        </div>
        <div className={statRow}>
          <span className="flex items-center gap-2 text-sm font-bold text-white">
            {t.sideHearts}
            {campaign ? (
              <CampaignBadge multiplier={campaign.multiplier} tooltip={t.campaignTooltip.replace("{name}", campaign.name)} />
            ) : null}
          </span>
          <span className={statValue}>{stats.hearts}</span>
        </div>

        <div className="mt-3 border-t border-white/10 pt-3">
          <div className={statRow}>
            <span className="text-sm font-bold text-white">{t.sideBoxOpened}</span>
            <span className={statValue}>{stats.boxesOpened}</span>
          </div>
          <div className={statRow}>
            <span className="text-sm font-bold text-white">{t.sideBoxLeft}</span>
            <span className={statValue}>{stats.boxesLeft}</span>
          </div>
        </div>

        <SecretBoxButton
          openLabel={t.openSecretBox}
          title={sb.title}
          giftTitle={sb.giftTitle}
          hint={sb.hint}
          remainingLabel={sb.remaining}
          count={stats.boxesLeft}
          locale={locale}
          openAction={openBoxAction}
        />
      </div>

      {/* 10 latest gift receivers */}
      <div className={panel}>
        <h2 className="text-center text-base font-extrabold uppercase leading-snug tracking-wide text-[#FFD98A]">
          {t.giftAwardsTitle}
        </h2>
        <ul className="mt-4 max-h-[420px] space-y-4 overflow-auto pr-1">
          {awards.map((a, i) => (
            <li key={`${a.name}-${a.awardedAt}-${i}`} className="flex items-center gap-3">
              <Avatar name={a.name} size={44} src={a.avatarUrl} />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-base font-extrabold text-[#FFD98A]">{a.name}</p>
                <p className="truncate text-sm font-bold text-white">
                  {t.receivedGiftPrefix} {giftLabel(a.giftKey, locale)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
