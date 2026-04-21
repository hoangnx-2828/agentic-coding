import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CountdownTimer } from "./countdown-timer";
import { RootFurtherContent } from "./root-further-content";

export function HeroSection() {
	const t = useTranslations("homepage");
	const eventStartTime = process.env.NEXT_PUBLIC_EVENT_START_TIME ?? "";

	return (
		<section className="relative bg-bg overflow-hidden">
			{/* Keyvisual BG — full-bleed, 1512x1392px, cover from top-center */}
			<div className="absolute inset-x-0 top-0 h-[1392px]">
				<Image
					src="/images/key-visual-bg.png"
					alt=""
					fill
					priority
					className="object-cover object-[50%_0%]"
				/>
			</div>

			{/* Cover gradient overlay — 1480px tall, 12deg angle per Figma */}
			<div
				className="absolute inset-x-0 top-0 h-[1480px] z-[1]"
				style={{
					background:
						"linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0) 48.92%)",
				}}
			/>

			{/* Hero content */}
			<div className="relative z-[2] flex flex-col justify-center min-h-screen max-w-[1224px] mx-auto w-full px-6 pt-20 pb-24">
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

					{/* Event info — time & venue inline, livestream below */}
					<div className="flex flex-col gap-2 font-bold">
						<div className="flex flex-wrap items-center gap-x-[60px] gap-y-2">
							<span>
								<span className="text-text-secondary-1 text-base tracking-[0.15px]">{t("eventInfo.timeLabel")} </span>
								<span className="text-text-primary-1 text-2xl">{t("eventInfo.timeValue")}</span>
							</span>
							<span>
								<span className="text-text-secondary-1 text-base tracking-[0.15px]">{t("eventInfo.venueLabel")} </span>
								<span className="text-text-primary-1 text-2xl">{t("eventInfo.venueValue")}</span>
							</span>
						</div>
						<p className="text-text-secondary-1 text-base font-bold tracking-[0.5px]">
							{t("eventInfo.livestream")}
						</p>
					</div>

					{/* CTA buttons — 40px gap, rounded-lg */}
					<div className="flex flex-wrap gap-10">
						<Link
							href="/awards"
							className="inline-flex items-center gap-2 bg-text-primary-1 text-text-primary-2 font-bold text-[22px] px-6 py-4 rounded-lg hover:bg-btn-primary-hover transition-colors"
						>
							{t("cta.aboutAwards")}
							<Image src="/images/icon-arrow-up.svg" alt="" width={24} height={24} className="w-6 h-6 [filter:brightness(0)]" />
						</Link>
						<Link
							href="/kudos"
							className="inline-flex items-center gap-2 border border-border bg-btn-secondary-normal text-text-secondary-1 font-bold text-[22px] px-6 py-4 rounded-lg hover:bg-btn-secondary-hover transition-colors"
						>
							{t("cta.aboutKudos")}
							<Image src="/images/icon-arrow-up.svg" alt="" width={24} height={24} className="w-6 h-6" />
						</Link>
					</div>
				</div>
			</div>

			{/* RootFurther content — still within the keyvisual BG area */}
			<div className="relative z-[2]">
				<RootFurtherContent />
			</div>
		</section>
	);
}
