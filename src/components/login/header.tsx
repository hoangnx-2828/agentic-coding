import Image from "next/image";
import { LanguageSelector } from "./language-selector";

export function Header() {
	return (
		<header className="fixed top-0 w-full h-20 z-50 flex items-center justify-between px-4 sm:px-12 lg:px-36 py-3 bg-[#0B0F12]/80">
			<Image
				src="/icons/logo.png"
				alt="SAA 2025"
				width={52}
				height={48}
				className="w-10 h-9 lg:w-[52px] lg:h-12"
				priority
			/>
			<LanguageSelector />
		</header>
	);
}
