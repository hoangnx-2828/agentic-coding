import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface FooterProps {
	variant?: "simple" | "full";
}

export function Footer({ variant = "full" }: FooterProps) {
	const t = useTranslations("common");
	const tHome = useTranslations("homepage");

	if (variant === "simple") {
		return (
			<footer className="fixed bottom-0 left-0 right-0 border-t border-divider px-6 py-6 md:px-[90px] md:py-10">
				<p
					className="text-center font-bold text-sm md:text-base text-text-secondary-1 leading-6"
					style={{ fontFamily: "var(--font-montserrat-alternates), sans-serif" }}
				>
					{t("footer")}
				</p>
			</footer>
		);
	}

	return (
		<footer className="border-t border-divider py-6 md:py-10">
			<div className="max-w-[1224px] mx-auto w-full px-6 flex flex-col md:flex-row items-center justify-between gap-6">
				{/* Left: SAA logo */}
				<div className="flex-shrink-0">
					<Link href="/">
						<Image
							src="/images/saa-logo.png"
							alt="SAA 2025"
							width={69}
							height={64}
							className="w-[52px] md:w-[69px] h-auto"
						/>
					</Link>
				</div>

				{/* Center: Nav links */}
				<nav className="flex flex-wrap justify-center gap-4 md:gap-8">
					<Link
						href="/"
						className="text-sm font-bold text-text-secondary-1 hover:text-text-primary-1 transition-colors"
					>
						{tHome("nav.aboutSaa")}
					</Link>
					<Link
						href="/awards"
						className="text-sm font-bold text-text-secondary-1 hover:text-text-primary-1 transition-colors"
					>
						{tHome("nav.awardsInfo")}
					</Link>
					<Link
						href="/kudos"
						className="text-sm font-bold text-text-secondary-1 hover:text-text-primary-1 transition-colors"
					>
						{tHome("nav.kudos")}
					</Link>
					<Link
						href="/standards"
						className="text-sm font-bold text-text-secondary-1 hover:text-text-primary-1 transition-colors"
					>
						{tHome("nav.standards")}
					</Link>
				</nav>

				{/* Right: copyright */}
				<p
					className="text-sm font-bold text-text-secondary-1 leading-6 text-center md:text-right"
					style={{ fontFamily: "var(--font-montserrat-alternates), sans-serif" }}
				>
					{t("footer")}
				</p>
			</div>
		</footer>
	);
}
