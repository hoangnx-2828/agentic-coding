import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CountdownTimer } from "./countdown-timer";

export function HeroSection() {
	const t = useTranslations("homepage");
	const eventStartTime = process.env.NEXT_PUBLIC_EVENT_START_TIME ?? "";

	return (
		<section className="relative min-h-screen bg-bg overflow-hidden">
			{/* Background image */}
			<Image
				src="/images/key-visual-bg.png"
				alt=""
				fill
				priority
				className="object-cover object-center"
			/>

			{/* Left gradient overlay */}
			<div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/100 via-25% to-transparent max-md:bg-gradient-to-b max-md:from-bg max-md:via-bg/90 max-md:to-bg/30" />

			{/* Content */}
			<div className="relative z-[1] flex flex-col justify-center min-h-screen px-6 md:px-12 xl:px-36 pt-20 pb-24">
				<div className="flex flex-col gap-8 md:gap-10 xl:gap-12">
					{/* ROOT FURTHER logo */}
					<Image
						src="/images/root-further.png"
						alt="ROOT FURTHER"
						width={451}
						height={200}
						priority
						className="w-[280px] md:w-[360px] xl:w-[451px] h-auto"
					/>

					{/* Coming soon + Countdown */}
					<div className="flex flex-col gap-4">
						<span className="text-text-secondary-1 text-sm font-semibold tracking-widest uppercase">
							{t("hero.comingSoon")}
						</span>
						<CountdownTimer targetDate={eventStartTime} />
					</div>

					{/* Event info */}
					<div className="flex flex-col gap-2 text-base font-semibold">
						<p>
							<span className="text-text-secondary-1">{t("eventInfo.timeLabel")} </span>
							<span className="text-text-primary-1">{t("eventInfo.timeValue")}</span>
						</p>
						<p>
							<span className="text-text-secondary-1">{t("eventInfo.venueLabel")} </span>
							<span className="text-text-primary-1">{t("eventInfo.venueValue")}</span>
						</p>
						<p className="text-text-secondary-1">{t("eventInfo.livestream")}</p>
					</div>

					{/* CTA buttons */}
					<div className="flex flex-wrap gap-4">
						<Link
							href="/awards"
							className="inline-flex items-center gap-2 bg-text-primary-1 text-text-primary-2 font-bold text-[22px] px-8 py-4 rounded-sm hover:bg-btn-primary-hover transition-colors"
						>
							{t("cta.aboutAwards")}
							<Image
								src="/images/icon-arrow-up.svg"
								alt=""
								width={20}
								height={20}
								className="w-5 h-5"
							/>
						</Link>
						<Link
							href="/kudos"
							className="inline-flex items-center gap-2 border border-text-primary-1 text-text-secondary-1 font-bold text-[22px] px-8 py-4 rounded-sm hover:bg-btn-secondary-hover transition-colors"
						>
							{t("cta.aboutKudos")}
							<Image
								src="/images/icon-arrow-up.svg"
								alt=""
								width={20}
								height={20}
								className="w-5 h-5"
							/>
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
