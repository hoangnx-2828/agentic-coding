import type { AwardCategory, KudosPromotion } from "@/types/awards";
import awardCategories from "@/data/award-categories.json";
import kudosPromotion from "@/data/kudos-promotion.json";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { HeroBanner } from "@/components/awards/hero-banner";
import { SectionTitle } from "@/components/awards/section-title";
import { AwardMenu } from "@/components/awards/award-menu";
import { AwardCard } from "@/components/awards/award-card";
import { KudosPromo } from "@/components/awards/kudos-promo";

const categories = awardCategories as AwardCategory[];
const kudos = kudosPromotion as KudosPromotion;

export default function AwardsPage() {
  return (
    <div className="min-h-screen bg-[#00101A]">
      <Header bgColor="rgba(16,20,23,0.8)" />
      <HeroBanner />
      <main className="mx-auto flex max-w-[1440px] flex-col gap-20 px-4 py-12 sm:px-12 sm:py-16 lg:gap-[120px] lg:px-36 lg:py-24">
        <SectionTitle />
        <div className="flex flex-col gap-20 lg:flex-row lg:gap-20">
          <AwardMenu categories={categories} />
          <div className="flex flex-1 flex-col gap-20">
            {categories.map((category) => (
              <AwardCard key={category.id} category={category} />
            ))}
          </div>
        </div>
        <KudosPromo data={kudos} />
      </main>
      <Footer />
    </div>
  );
}
