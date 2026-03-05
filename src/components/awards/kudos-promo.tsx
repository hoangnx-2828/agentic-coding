import type { KudosPromotion } from "@/types/awards";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/arrow-right-icon";

type KudosPromoProps = {
  data: KudosPromotion;
};

export function KudosPromo({ data }: KudosPromoProps) {
  return (
    <section className="relative h-auto min-h-[300px] w-full overflow-hidden rounded-2xl bg-cover bg-center lg:h-[500px]"
      style={{
        backgroundImage: `url('${data.backgroundImageUrl}')`,
      }}
    >
      <div className="relative z-10 flex h-full flex-col justify-center gap-8 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-16">
        <div className="flex max-w-[470px] flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-montserrat text-xl font-bold leading-8 text-white lg:text-2xl lg:leading-8">
              {data.subtitle}
            </p>
            <h3 className="font-montserrat text-3xl font-bold leading-tight text-white lg:text-[57px] lg:leading-[64px]">
              {data.title}
            </h3>
          </div>
          <p className="font-montserrat text-sm font-normal leading-5 text-[#DBD1C1]">
            {data.description}
          </p>
          <Link
            href={data.ctaUrl}
            className="group inline-flex items-center gap-2 font-montserrat text-base font-bold leading-6 text-[#FFEA9E] transition-all duration-150 ease-in-out hover:opacity-80"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRightIcon
              width={20}
              height={20}
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="hidden lg:block">
          <Image
            src="/images/awards/kudos-decoration.png"
            alt="KUDOS decoration"
            width={272}
            height={219}
            className="h-auto w-[272px] opacity-80"
          />
        </div>
      </div>
    </section>
  );
}
