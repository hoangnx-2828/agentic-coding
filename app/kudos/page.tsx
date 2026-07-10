import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getKudosPageContent } from "@/lib/i18n/dictionaries/kudos-page-content";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import { getKudosBoard, getProfilesDirectory, distinctDepartments } from "@/lib/kudos/kudos-dal";
import {
  getMyKudoStats,
  getActiveCampaign,
  getLatestGiftAwards,
  getSpotlightData,
} from "@/lib/kudos/kudos-page-dal";
import { openSecretBox } from "@/app/kudos/secret-box-actions";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";
import QuickWidget from "@/components/home/quick-widget";
import KudosHero from "@/components/kudos/kudos-hero";
import KudoPostCard from "@/components/kudos/kudo-post-card";
import KudoFeedCard from "@/components/kudos/kudo-feed-card";
import KudosFilterBar from "@/components/kudos/kudos-filter-bar";
import KudosPagination from "@/components/kudos/kudos-pagination";
import HighlightCarousel from "@/components/kudos/highlight-carousel";
import SpotlightBoard from "@/components/kudos/spotlight-board";
import KudosSidebar from "@/components/kudos/kudos-sidebar";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

interface KudosPageProps {
  searchParams: Promise<{ tag?: string; dep?: string; page?: string }>;
}

/** ALL KUDOS list page size. */
const PAGE_SIZE = 20;

/**
 * Sun* Kudos landing — rebuilt from the new mocks. Hero (KUDOS + write/search
 * pills) · HIGHLIGHT KUDOS carousel · SPOTLIGHT BOARD live word-cloud ·
 * ALL KUDOS list with editable own-cards + personal stats / gifts rail.
 */
export default async function KudosPage({ searchParams }: KudosPageProps) {
  const { tag, dep, page } = await searchParams;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getKudosPageContent(locale);
  const menu = getMenuContent(locale);

  const board = await getKudosBoard();
  const me = board.me;
  const [stats, campaign, awards, spotlight, directory] = await Promise.all([
    getMyKudoStats(me.id),
    getActiveCampaign(),
    getLatestGiftAwards(10),
    getSpotlightData(),
    getProfilesDirectory(),
  ]);
  const searchEntries = directory.map((p) => ({
    id: p.id,
    name: p.name,
    code: p.code,
    avatarUrl: p.avatar_url ?? null,
  }));

  const cardLabels = {
    copyLink: t.copyLink,
    copied: t.copied,
    spam: t.spam,
    anonymous: t.anonymous,
    editLabel: t.editLabel,
    viewDetail: t.viewDetail,
    close: t.close,
  };

  // Header filters (?tag= / ?dep=) apply to BOTH sections: hide
  // community-standards violations, then narrow by hashtag/department.
  const filtered = board.views.filter(
    (v) => !v.spam && (!tag || v.hashtags.includes(tag)) && (!dep || v.recipient.department === dep),
  );

  // ALL KUDOS list — paginated at PAGE_SIZE per page (URL-driven ?page=).
  const all = filtered;
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const paged = all.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // HIGHLIGHT KUDOS — top 5 by hearts within the SAME filtered set.
  const highlight = [...filtered].sort((a, b) => b.hearts - a.hearts).slice(0, 5);
  const highlightCards = highlight.map((k) => (
    <KudoPostCard key={k.id} kudo={k} labels={cardLabels} locale={locale} variant="highlight" />
  ));

  const caption = "text-sm font-bold text-white/90";
  const heading = "text-4xl font-extrabold uppercase tracking-tight text-[#FFD98A] sm:text-5xl";

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      <main className="flex-1 pt-20" style={{ fontFamily: "var(--font-montserrat)" }}>
        <KudosHero t={t} directory={searchEntries} />

        {/* HIGHLIGHT KUDOS */}
        <section className="px-6 py-12 sm:px-10 lg:px-36">
          <p className={caption}>{t.caption}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
            <h2 className={heading}>{t.highlightTitle}</h2>
            <KudosFilterBar
              hashtags={board.allHashtags}
              departments={distinctDepartments(directory)}
              labels={{ hashtag: t.filterHashtag, department: t.filterDepartment, all: t.filterAll }}
            />
          </div>
          <div className="mt-10">
            {highlightCards.length ? (
              <HighlightCarousel items={highlightCards} />
            ) : (
              <p className="rounded-2xl bg-[#0B0F12] p-8 text-center text-white/60 ring-1 ring-white/10">{t.filterEmpty}</p>
            )}
          </div>
        </section>

        {/* SPOTLIGHT BOARD */}
        <section className="px-6 py-12 sm:px-10 lg:px-36">
          <p className={caption}>{t.caption}</p>
          <div className="mt-2 border-t border-white/15 pt-4">
            <h2 className={heading}>{t.spotlightTitle}</h2>
          </div>
          <div className="mt-8">
            <SpotlightBoard
              total={spotlight.total}
              names={spotlight.names}
              events={spotlight.events}
              labels={{ search: t.spotlightSearch, kudosUnit: t.spotlightUnit, eventSuffix: t.spotlightEvent }}
            />
          </div>
        </section>

        {/* ALL KUDOS */}
        <section id="recent" className="scroll-mt-24 px-6 py-12 sm:px-10 lg:px-36">
          {/* Whole card + rail cluster is capped (~1060px) and centred, so the
              kudo card keeps its compact portrait shape from the design (not a
              wide rectangle) and the cluster sits centred, not shifted left. */}
          <div className="mx-auto w-full max-w-[1060px]">
            <p className={caption}>{t.caption}</p>
            <div className="mt-2 border-t border-white/15 pt-4">
              <h2 className={heading}>{t.allTitle}</h2>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
              <div className="flex flex-col gap-8">
                {all.length === 0 ? (
                  <p className="rounded-2xl bg-[#0B0F12] p-8 text-center text-white/60 ring-1 ring-white/10">{t.filterEmpty}</p>
                ) : (
                  <>
                    {paged.map((k) => (
                      <KudoFeedCard
                        key={k.id}
                        kudo={k}
                        labels={cardLabels}
                        locale={locale}
                        canEdit={me.userLinked && k.senderId === me.id}
                      />
                    ))}
                    <KudosPagination page={currentPage} totalPages={totalPages} tag={tag} dep={dep} />
                  </>
                )}
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <KudosSidebar
                  locale={locale}
                  t={t}
                  sb={{ title: menu.secretBoxTitle, giftTitle: menu.btcGiftTitle, hint: menu.secretBoxHint, remaining: menu.secretBoxRemaining }}
                  stats={stats}
                  campaign={campaign}
                  awards={awards}
                  openBoxAction={openSecretBox}
                />
              </aside>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter t={dict.home} />
      <QuickWidget labels={{ quickWidget: dict.home.a11y.quickWidget, rules: menu.rules, writeKudos: menu.writeKudos }} />
    </div>
  );
}
