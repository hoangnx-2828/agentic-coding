"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const footerLinks = [
  { label: "About SAA 2025", href: "/" },
  { label: "Award Information", href: "/awards" },
  { label: "Sun* Kudos", href: "/kudos" },
  { label: "Tiêu chuẩn chung", href: "/standards" },
];

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="w-full px-4 py-6 sm:px-12 sm:py-8 lg:px-[90px] lg:py-10">
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-20">
        <Image
          src="/icons/logo-footer.png"
          alt="SAA 2025"
          width={69}
          height={64}
          className="h-12 w-auto lg:h-16"
        />
        <nav className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
          {footerLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-montserrat-alternates text-base font-bold leading-6 transition-colors duration-200 ${
                  isActive
                    ? "text-[#FFEA9E]"
                    : "text-white hover:text-[#FFEA9E]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <p className="mt-8 text-center font-montserrat-alternates text-base font-bold leading-6 text-white">
        Bản quyền thuộc về Sun* &copy; 2025
      </p>
    </footer>
  );
}
