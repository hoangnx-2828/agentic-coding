import Image from "next/image";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { getNotificationsPage } from "@/lib/notifications/notifications-dal";
import { getNotificationStrings, renderNotificationMessage } from "@/lib/i18n/dictionaries/notification-content";
import { timeAgo } from "@/lib/notifications/time-ago";
import { markNotificationRead, markAllNotificationsRead } from "./actions";
import SiteHeader from "@/components/home/site-header";
import NotificationItem from "@/components/notifications/notification-item";
import Pagination from "@/components/ui/pagination";

/** Notifications per page. */
const PAGE_SIZE = 20;

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700", "800"],
  variable: "--font-montserrat",
});

interface NotificationsPageProps {
  searchParams: Promise<{ page?: string }>;
}

/** All notifications — Figma "All notifications": centered panel over the key visual. */
export default async function NotificationsPage({ searchParams }: NotificationsPageProps) {
  const { page } = await searchParams;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const s = getNotificationStrings(locale);
  const me = await getCurrentProfile();
  const { items, total } = await getNotificationsPage(me.id, Math.max(1, Number(page) || 1), PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  // Relative "x minutes ago" labels — evaluated once per request in an RSC.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  return (
    <div className={`${montserrat.variable} relative min-h-screen overflow-hidden bg-[#00101A]`}>
      <Image src="/keyvisual/kv-hero.jpg" alt="" fill aria-hidden className="select-none object-cover object-right-top" />
      <div className="absolute inset-0 bg-[#00101A]/50" aria-hidden />
      <SiteHeader locale={locale} t={dict.home} />

      <main className="relative z-10 px-4 pb-16 pt-28" style={{ fontFamily: "var(--font-montserrat)" }}>
        <div className="mx-auto w-full max-w-[640px] overflow-hidden rounded-xl bg-[#101720] shadow-2xl ring-1 ring-white/10">
          <div className="flex items-center justify-between px-5 py-4">
            <h1 className="text-xl font-extrabold text-white">{s.title}</h1>
            <form action={markAllNotificationsRead}>
              <button type="submit" className="flex items-center gap-2 text-sm font-bold text-white hover:text-[#FFD98A]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M4 6h16M7 12h13M10 18h10" strokeLinecap="round" />
                </svg>
                {s.markAllRead}
              </button>
            </form>
          </div>
          <div className="divide-y divide-white/10">
            {items.length === 0 ? (
              <p className="px-5 py-10 text-center text-sm text-white/60">{s.empty}</p>
            ) : (
              items.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  message={renderNotificationMessage(n, locale)}
                  timeLabel={timeAgo(n.createdAt, locale, now)}
                  standardsLabel={s.standardsLink}
                  markReadAction={markNotificationRead}
                />
              ))
            )}
          </div>
        </div>

        <div className="mx-auto mt-6 w-full max-w-[640px]">
          <Pagination page={currentPage} totalPages={totalPages} hrefFor={(p) => `/notifications?page=${p}`} />
        </div>
      </main>
    </div>
  );
}
