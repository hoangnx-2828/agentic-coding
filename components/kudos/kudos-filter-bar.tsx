"use client";

import { useRouter, useSearchParams } from "next/navigation";
import SelectDropdown from "@/components/ui/select-dropdown";

interface KudosFilterBarProps {
  hashtags: string[];
  departments: string[];
  labels: { hashtag: string; department: string; all: string };
}

/**
 * Hashtag + department filters for the Kudos feed (Figma "Dropdown Hashtag
 * filter" + "Dropdown Department"). State lives in the URL (?tag=&dep=) so the
 * server component filters and the result is shareable.
 */
export default function KudosFilterBar({ hashtags, departments, labels }: KudosFilterBarProps) {
  const router = useRouter();
  const params = useSearchParams();

  const apply = (key: "tag" | "dep", value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === labels.all) next.delete(key);
    else next.set(key, value);
    next.delete("page"); // changing a filter resets to the first page
    router.push(`/kudos?${next.toString()}#recent`, { scroll: false });
  };

  const current = (key: "tag" | "dep", prefix = "") => {
    const v = params.get(key);
    return v ? `${prefix}${v}` : labels.all;
  };

  return (
    <div className="flex flex-wrap gap-3">
      <SelectDropdown
        key={`tag-${current("tag")}`}
        label={labels.hashtag}
        options={[labels.all, ...hashtags.map((h) => `#${h}`)]}
        defaultValue={current("tag", "#")}
        onChange={(v) => apply("tag", v.replace(/^#/, ""))}
      />
      <SelectDropdown
        key={`dep-${current("dep")}`}
        label={labels.department}
        options={[labels.all, ...departments]}
        defaultValue={current("dep")}
        onChange={(v) => apply("dep", v)}
      />
    </div>
  );
}
