import type { AwardCategory } from "@/types/awards";
import { TargetIcon } from "@/components/icons/target-icon";
import { DiamondIcon } from "@/components/icons/diamond-icon";
import { LicenseIcon } from "@/components/icons/license-icon";
import { AwardImage } from "./award-image";
import { PrizeValue } from "./prize-value";

type AwardCardProps = {
  category: AwardCategory;
};

function getUnitLabel(unit: AwardCategory["awardUnit"]): string {
  switch (unit) {
    case "individual":
      return "Đơn vị: Cá nhân";
    case "team":
      return "Đơn vị: Tập thể";
    case "both":
      return "Đơn vị: Cá nhân & Tập thể";
  }
}

function formatCount(count: number): string {
  return count.toString().padStart(2, "0");
}

export function AwardCard({ category }: AwardCardProps) {
  return (
    <section
      id={`award-${category.id}`}
      className="flex w-full flex-col gap-10 lg:flex-row lg:gap-20"
    >
      <AwardImage
        src={category.imageUrl}
        alt={`${category.name} 賞アイコン`}
      />
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex items-center gap-3">
          <TargetIcon
            width={20}
            height={20}
            className="shrink-0 text-[#FFEA9E]"
          />
          <h3 className="font-montserrat text-xl font-bold leading-8 text-[#FFEA9E] lg:text-2xl">
            {category.name}
          </h3>
        </div>

        <p className="font-montserrat text-sm font-normal leading-5 text-white">
          {category.description}
        </p>

        <div className="h-px w-full bg-[#2E3940]" />

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <DiamondIcon
              width={20}
              height={20}
              className="shrink-0 text-white"
            />
            <span className="font-montserrat text-base font-normal leading-6 text-white">
              Số lượng giải thưởng:
            </span>
          </div>
          <p className="font-montserrat text-2xl font-bold leading-[44px] text-white lg:text-4xl">
            {formatCount(category.awardCount)}
          </p>
          <p className="font-montserrat text-sm font-bold leading-5 text-white">
            {getUnitLabel(category.awardUnit)}
          </p>
        </div>

        <div className="h-px w-full bg-[#2E3940]" />

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <LicenseIcon
              width={20}
              height={20}
              className="shrink-0 text-white"
            />
            <span className="font-montserrat text-base font-normal leading-6 text-white">
              Giá trị giải thưởng:
            </span>
          </div>
          <PrizeValue prizeValues={category.prizeValues} />
        </div>
      </div>
    </section>
  );
}
