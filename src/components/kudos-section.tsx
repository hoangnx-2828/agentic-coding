import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function KudosSection() {
	const t = useTranslations("homepage");

	return (
		<section className="max-w-[1224px] mx-auto w-full px-6 py-16">
			<div className="relative rounded-2xl overflow-hidden">
				{/* Background image */}
				<Image
					src="/images/kudos-bg.png"
					alt=""
					fill
					className="object-cover"
				/>

				{/* Content overlay */}
				<div className="relative z-10 flex flex-col md:flex-row items-center gap-8 px-8 md:px-12 py-12 md:py-16">
					{/* Left: 60% content */}
					<div className="flex flex-col gap-6 md:w-3/5">
						{/* Label */}
						<span className="text-sm uppercase tracking-widest font-semibold text-text-primary-1">
							{t("kudos.label")}
						</span>

						{/* Title */}
						<h2
							className="text-[40px] md:text-[57px] font-bold leading-tight text-text-primary-1"
							style={{ fontFamily: "var(--font-montserrat-alternates), sans-serif" }}
						>
							{t("kudos.title")}
						</h2>

						{/* Description */}
						<p className="text-base text-text-secondary-1 leading-7">
							{t("kudos.description")}
						</p>

						{/* Detail button */}
						<div>
							<Link
								href="/kudos"
								className="inline-flex items-center gap-2 bg-text-primary-1 text-[#00101A] font-bold px-6 py-3 rounded-sm hover:opacity-90 transition-opacity"
							>
								{t("kudos.detail")}
								<Image
									src="/images/icon-arrow-up.svg"
									alt=""
									width={16}
									height={16}
								/>
							</Link>
						</div>
					</div>

					{/* Right: 40% logo */}
					<div className="flex justify-center md:w-2/5">
						<Image
							src="/images/kudos-logo.svg"
							alt="Sun* Kudos"
							width={280}
							height={280}
							className="w-[200px] md:w-[280px] h-auto"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
