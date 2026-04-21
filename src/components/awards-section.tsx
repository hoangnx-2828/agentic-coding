import { useTranslations } from "next-intl";
import { AwardCard } from "./award-card";

interface AwardItem {
	slug: string;
	title: string;
	description: string;
	nameImage: string;
}

export function AwardsSection() {
	const t = useTranslations("homepage");
	const raw = t.raw("awards.items");
	const items: AwardItem[] = Array.isArray(raw) ? raw : [];

	const row1 = items.slice(0, 3);
	const row2 = items.slice(3, 6);

	return (
		<section className="max-w-[1224px] mx-auto w-full px-6 py-16">
			{/* Section header — gap 16px */}
			<div className="flex flex-col gap-4 mb-20">
				{/* Caption — 24px, white, bold */}
				<p className="text-2xl font-bold text-text-secondary-1 leading-8">
					{t("awards.caption")}
				</p>

				{/* Full-width divider */}
				<div className="h-px w-full bg-divider" />

				{/* Title — 57px, gold */}
				<h2 className="text-[40px] xl:text-[57px] font-bold text-text-primary-1 leading-tight tracking-[-0.25px]">
					{t("awards.title")}
				</h2>
			</div>

			{/* Card grid — 2 rows, 3 per row, 80px gaps */}
			<div className="flex flex-col gap-20">
				{[row1, row2].map((row, rowIdx) => (
					<div key={rowIdx} className="flex flex-wrap justify-between gap-y-20">
						{row.map((item) => (
							<AwardCard
								key={item.slug}
								slug={item.slug}
								title={item.title}
								description={item.description}
								nameImage={item.nameImage}
								detailLabel={t("awards.detail")}
							/>
						))}
					</div>
				))}
			</div>
		</section>
	);
}
