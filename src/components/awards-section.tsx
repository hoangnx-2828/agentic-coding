import { useTranslations } from "next-intl";
import { AwardCard } from "./award-card";

interface AwardItem {
	slug: string;
	title: string;
	description: string;
	image: string;
	nameImage: string;
}

export function AwardsSection() {
	const t = useTranslations("homepage");
	const raw = t.raw("awards.items");
	const items: AwardItem[] = Array.isArray(raw) ? raw : [];

	return (
		<section className="px-6 md:px-12 xl:px-36 py-16">
			{/* Section header */}
			<div className="flex flex-col gap-4 mb-12">
				<p className="text-sm uppercase tracking-widest text-text-primary-1">
					{t("awards.caption")}
				</p>
				<div className="h-px w-16 bg-text-primary-1" />
				<h2 className="text-[57px] font-bold text-text-primary-1 leading-tight">
					{t("awards.title")}
				</h2>
				<p className="text-base text-text-secondary-2">
					{t("awards.subtitle")}
				</p>
			</div>

			{/* Card grid */}
			<div className="grid grid-cols-2 xl:grid-cols-3 gap-6">
				{items.map((item) => (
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
		</section>
	);
}
