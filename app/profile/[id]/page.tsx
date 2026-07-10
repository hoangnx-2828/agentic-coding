import { notFound, redirect } from "next/navigation";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getProfileContent } from "@/lib/i18n/dictionaries/profile-content";
import { getKudosPageContent } from "@/lib/i18n/dictionaries/kudos-page-content";
import { getKudosBoard, getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { getPublicProfile } from "@/lib/kudos/kudos-page-dal";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";
import ProfileHero from "@/components/profile/profile-hero";
import KudoFeedCard from "@/components/kudos/kudo-feed-card";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

interface PublicProfilePageProps {
  params: Promise<{ id: string }>;
}

/**
 * Another Sunner's public profile — opened from the Kudos hero search. Same
 * banner/stats card as the self profile, but with NO "Open Secret Box" button.
 */
export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const { id } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getProfileContent(locale);
  const kudosT = getKudosPageContent(locale);

  const me = await getCurrentProfile();
  if (me.userLinked && me.id === id) redirect("/profile");

  // Independent reads run together (was sequential).
  const [profile, board] = await Promise.all([getPublicProfile(id), getKudosBoard()]);
  if (!profile) notFound();

  // Exclude spam: a hidden kudo must never surface on a THIRD PARTY's profile —
  // it's visible only to its own sender (on their own profile).
  const received = board.views.filter((v) => v.recipient.id === id && !v.spam);

  const heroData = {
    name: profile.name,
    code: profile.code,
    tier: profile.tier,
    avatarUrl: profile.avatarUrl,
    collectedIcons: profile.collectedIcons,
    stats: {
      kudosReceived: profile.stats.received,
      kudosSent: profile.stats.sent,
      heartsReceived: profile.stats.hearts,
      secretBoxOpened: profile.stats.boxesOpened,
      secretBoxUnopened: profile.stats.boxesLeft,
    },
  };

  const cardLabels = {
    copyLink: kudosT.copyLink,
    copied: kudosT.copied,
    spam: kudosT.spam,
    anonymous: kudosT.anonymous,
    editLabel: kudosT.editLabel,
    viewDetail: kudosT.viewDetail,
    close: kudosT.close,
  };

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      <main className="flex-1">
        {/* No openBoxAction (Secret Box hidden). A "send them a kudo" CTA replaces
            the private stats card, and the icon heading names this Sunner. */}
        <ProfileHero
          t={t}
          locale={locale}
          sb={{ title: "", giftTitle: "", hint: "", remaining: "" }}
          data={heroData}
          iconCollectionLabel={t.iconCollectionOf.replace("{name}", profile.name)}
          cta={{ label: t.sendKudoTo.replace("{name}", profile.name), href: `/kudos/write?to=${profile.id}` }}
        />

        <section className="px-6 pb-16 sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
          <p className="text-sm text-white/50">{t.caption}</p>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-6">
            <h2 className="text-3xl font-extrabold text-[#FFD98A]">{t.kudosTitle}</h2>
            <span className="text-base font-bold text-white">
              {t.receivedCount.replace("{count}", String(received.length))}
            </span>
          </div>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-6">
            {received.map((post) => (
              <KudoFeedCard key={post.id} kudo={post} labels={cardLabels} locale={locale} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter t={dict.home} />
    </div>
  );
}
