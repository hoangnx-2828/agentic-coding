"use client";

import type { AwardCategory } from "@/types/awards";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { AwardMenuItem } from "./award-menu-item";

type AwardMenuProps = {
  categories: AwardCategory[];
};

export function AwardMenu({ categories }: AwardMenuProps) {
  const sectionIds = categories.map((c) => `award-${c.id}`);
  const { activeId, scrollToSection } = useScrollSpy({ sectionIds });

  return (
    <nav
      aria-label="Award categories"
      className="hidden w-[178px] shrink-0 lg:sticky lg:top-[92px] lg:flex lg:h-fit lg:flex-col lg:gap-4"
    >
      {categories.map((category) => {
        const sectionId = `award-${category.id}`;
        return (
          <AwardMenuItem
            key={category.id}
            label={category.name}
            isActive={activeId === sectionId}
            onClick={() => scrollToSection(sectionId)}
          />
        );
      })}
    </nav>
  );
}
