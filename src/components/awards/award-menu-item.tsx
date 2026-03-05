import { TargetIcon } from "@/components/icons/target-icon";

type AwardMenuItemProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export function AwardMenuItem({ label, isActive, onClick }: AwardMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? "true" : undefined}
      className={`group flex cursor-pointer items-center gap-3 px-4 py-4 text-left font-montserrat text-base font-bold leading-6 transition-all duration-200 ease-in-out focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 ${
        isActive
          ? "border-b border-[#FFEA9E] text-[#FFEA9E] [text-shadow:0_0_6px_#FAE287]"
          : "text-white hover:text-[#FFEA9E] hover:[text-shadow:0_0_6px_#FAE287]"
      }`}
    >
      <TargetIcon
        width={16}
        height={16}
        className={`shrink-0 transition-all duration-200 ${
          isActive
            ? "drop-shadow-[0_0_6px_#FAE287]"
            : "group-hover:drop-shadow-[0_0_6px_#FAE287]"
        }`}
      />
      <span>{label}</span>
    </button>
  );
}
