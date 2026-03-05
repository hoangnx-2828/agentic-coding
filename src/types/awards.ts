export type PrizeValue = {
  label: string;
  amount: number;
  currency: string;
  target?: string;
};

export type AwardCategory = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  awardCount: number;
  awardUnit: "individual" | "team" | "both";
  prizeValues: PrizeValue[];
  displayOrder: number;
};

export type KudosPromotion = {
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  backgroundImageUrl: string;
};
