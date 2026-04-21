import Image from "next/image";
import { useTranslations } from "next-intl";

export function RootFurtherContent() {
	const t = useTranslations("homepage");

	return (
		<section className="bg-bg px-6 md:px-12 xl:px-36 py-16">
			{/* Root / Further text images */}
			<div className="flex items-center gap-4 mb-10">
				<Image
					src="/images/root-text.png"
					alt="Root"
					width={189}
					height={67}
					className="h-auto w-[120px] md:w-[160px] xl:w-[189px]"
				/>
				<Image
					src="/images/further-text.png"
					alt="Further"
					width={290}
					height={67}
					className="h-auto w-[184px] md:w-[240px] xl:w-[290px]"
				/>
			</div>

			{/* Paragraphs */}
			<div className="flex flex-col gap-6 font-bold text-base leading-8 text-text-secondary-1">
				<p>{t("rootFurther.paragraph1")}</p>
				<p>{t("rootFurther.paragraph2")}</p>
				<p>{t("rootFurther.paragraph3")}</p>

				{/* Quote block */}
				<blockquote className="text-center italic py-6">
					<p className="text-text-primary-1 text-lg md:text-xl font-bold">
						{t("rootFurther.quote")}
					</p>
					<p className="text-text-secondary-1 text-base mt-2">
						{t("rootFurther.quoteVi")}
					</p>
				</blockquote>

				<p>{t("rootFurther.paragraph4")}</p>
				<p>{t("rootFurther.paragraph5")}</p>
			</div>
		</section>
	);
}
