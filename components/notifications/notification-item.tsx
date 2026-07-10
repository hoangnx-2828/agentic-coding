"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { NotificationView } from "@/lib/notifications/notifications-dal";

/** Per-type icon, colored like the design (mail/heart/gift/star/warn/list/flag). */
function TypeIcon({ type }: { type: NotificationView["type"] }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", strokeWidth: 1.8, "aria-hidden": true as const };
  switch (type) {
    case "kudo_received":
    case "general":
      return (
        <svg {...common} stroke="#4A9EDA">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "heart_received":
      return (
        <svg {...common} stroke="#E8425A">
          <path d="M12 20s-7-4.6-9-8.5C1.6 8.6 3.6 5.5 6.8 5.5c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.2 0 5.2 3.1 3.8 6-.4.8-1 1.6-1.7 2.3" />
          <path d="M18 13v6M15 16h6" />
        </svg>
      );
    case "secret_box":
      return (
        <svg {...common} stroke="#FFC24B">
          <rect x="3" y="9" width="18" height="4" />
          <path d="M5 13v7h14v-7M12 9v11M12 9C10 9 7.5 8.5 7.5 6.5S10.5 4 12 6c1.5-2 4.5-1.5 4.5.5S14 9 12 9Z" />
        </svg>
      );
    case "level_up":
      return (
        <svg {...common} stroke="#35C1D0">
          <path d="M12 3l2.7 5.8 6.3.6-4.8 4.2 1.4 6.2L12 16.6l-5.6 3.2 1.4-6.2L3 9.4l6.3-.6z" />
        </svg>
      );
    case "kudo_hidden":
      return (
        <svg {...common} stroke="#FFC24B">
          <path d="M12 4 2.5 20h19z" />
          <path d="M12 10v4.5M12 17.4v.2" strokeLinecap="round" />
        </svg>
      );
    case "collection_complete":
      return (
        <svg {...common} stroke="#5BC463">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h5M8 13h3" strokeLinecap="round" />
          <path d="m13.5 15 1.8 1.8 3-3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "review_needed":
      return (
        <svg {...common} stroke="#E85BB0">
          <path d="M5 21V4" strokeLinecap="round" />
          <path d="M5 5h12l-2.5 3.5L17 12H5" />
          <path d="m14 17 4 4M18 17l-4 4" strokeLinecap="round" />
        </svg>
      );
  }
}

export interface NotificationItemProps {
  notification: NotificationView;
  message: string;
  timeLabel: string;
  /** Extra inline link for kudo_hidden ("Community Standards ↗"). */
  standardsLabel: string;
  markReadAction: (id: number) => Promise<void>;
}

/** One row of the notification list (shared by the bell dropdown and /notifications). */
export default function NotificationItem({ notification: n, message, timeLabel, standardsLabel, markReadAction }: NotificationItemProps) {
  const router = useRouter();

  const open = () => {
    // Mark read in the background, then follow the link.
    void markReadAction(n.id);
    if (n.link) router.push(n.link);
  };

  return (
    <button
      type="button"
      onClick={open}
      className={`flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-white/10 ${
        n.read ? "" : "bg-[#242B33]"
      }`}
    >
      <span className="mt-0.5 shrink-0">
        <TypeIcon type={n.type} />
      </span>
      <span className="flex-1">
        <span className="block whitespace-pre-line break-words text-sm font-bold leading-5 text-white">{message}</span>
        {n.type === "kudo_hidden" ? (
          <Link
            href="/standards"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-white underline underline-offset-2 hover:text-[#FFD98A]"
          >
            {standardsLabel} ↗
          </Link>
        ) : null}
        <span className="mt-1.5 block text-xs text-white/50">{timeLabel}</span>
      </span>
      {!n.read ? <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-500" aria-hidden /> : null}
    </button>
  );
}
