import Link from "next/link";
import { notFound } from "next/navigation";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getKudosPageContent } from "@/lib/i18n/dictionaries/kudos-page-content";
import { getKudosBoard } from "@/lib/kudos/kudos-dal";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";
import KudoPostCard from "@/components/kudos/kudo-post-card";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

interface KudoDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Single Kudo detail — the target of notification links ("click notification →
 * kudo detail") and the highlight "View details". Shows the full card on its own
 * page so it's reachable regardless of the paginated ALL KUDOS list.
 */
export default async function KudoDetailPage({ params }: KudoDetailPageProps) {
  const { id } = await params;
  const kudoId = Number(id);
  if (!Number.isInteger(kudoId)) notFound();

  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getKudosPageContent(locale);

  const board = await getKudosBoard();
  const me = board.me;
  const kudo = board.views.find((v) => v.id === kudoId);
  // A hidden (spam) kudo is visible only to its own sender (to edit it); anyone
  // else gets 404 so flagged content is never shipped to the public.
  if (!kudo || (kudo.spam && !(me.userLinked && kudo.senderId === me.id))) notFound();

  const cardLabels = {
    copyLink: t.copyLink,
    copied: t.copied,
    spam: t.spam,
    anonymous: t.anonymous,
    editLabel: t.editLabel,
    viewDetail: t.viewDetail,
  };

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      <main className="flex-1 px-6 py-12 pt-28 sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
        <div className="mx-auto w-full max-w-[640px]">
          <Link
            href="/kudos"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/70 transition-colors hover:text-[#FFD98A]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.allTitle}
          </Link>

          <div className="mt-6">
            <KudoPostCard
              kudo={kudo}
              labels={cardLabels}
              locale={locale}
              canEdit={me.userLinked && kudo.senderId === me.id}
            />
          </div>
        </div>
      </main>

      <SiteFooter t={dict.home} />
    </div>
  );
}
