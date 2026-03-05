"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TargetIcon } from "@/components/icons/target-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { FlagVnIcon } from "@/components/icons/flag-vn-icon";
import { NotificationIcon } from "@/components/icons/notification-icon";
import { UserProfileIcon } from "@/components/icons/user-profile-icon";

type NavItem = {
  label: string;
  href: string;
  icon?: boolean;
};

const navItems: NavItem[] = [
  { label: "About SAA 2025", href: "/" },
  { label: "Award Information", href: "/awards", icon: true },
  { label: "Sun* Kudos", href: "/kudos" },
];

type HeaderProps = {
  bgColor?: string;
};

export function Header({ bgColor = "rgba(16,20,23,0.8)" }: HeaderProps) {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 flex h-20 w-full items-center justify-between px-4 py-3 backdrop-blur-sm sm:px-12 lg:px-36"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex items-center gap-16">
        <Link href="/">
          <Image
            src="/icons/logo.png"
            alt="SAA 2025"
            width={52}
            height={48}
            className="h-9 w-10 lg:h-12 lg:w-[52px]"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-2 rounded px-4 py-2 font-montserrat text-base font-bold leading-6 tracking-[0.15px] transition-all duration-200 ease-in-out ${
                  isActive
                    ? "border-b border-[#FFEA9E] bg-[#FFEA9E]/10 text-[#FFEA9E] [text-shadow:0_0_6px_#FAE287]"
                    : "text-white hover:bg-[#FFEA9E]/5 hover:text-[#FFEA9E] hover:[text-shadow:0_0_6px_#FAE287]"
                }`}
              >
                {item.icon && (
                  <TargetIcon
                    width={16}
                    height={16}
                    className={`transition-all duration-200 ${
                      isActive
                        ? "drop-shadow-[0_0_6px_#FAE287]"
                        : "group-hover:drop-shadow-[0_0_6px_#FAE287]"
                    }`}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="hidden items-center gap-1 rounded px-3 py-2 text-sm font-bold text-white transition-colors hover:text-[#FFEA9E] lg:flex"
        >
          <FlagVnIcon width={20} height={20} />
          <span>VN</span>
          <ChevronDownIcon width={16} height={16} />
        </button>
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:text-[#FFEA9E]"
        >
          <NotificationIcon width={24} height={24} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D4271D]" />
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:text-[#FFEA9E]"
        >
          <UserProfileIcon width={24} height={24} />
        </button>
      </div>
    </header>
  );
}
