import type { PrizeValue as PrizeValueType } from "@/types/awards";

type PrizeValueProps = {
  prizeValues: PrizeValueType[];
};

function formatCurrency(amount: number): string {
  return amount.toLocaleString("vi-VN");
}

export function PrizeValue({ prizeValues }: PrizeValueProps) {
  return (
    <div className="flex flex-col gap-4">
      {prizeValues.map((prize, index) => (
        <div key={prize.label}>
          {index > 0 && (
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#2E3940]" />
              <span className="font-montserrat text-sm font-bold text-white">
                Hoặc
              </span>
              <div className="h-px flex-1 bg-[#2E3940]" />
            </div>
          )}
          <p className="font-montserrat text-2xl font-bold leading-[44px] text-[#FFEA9E] lg:text-4xl">
            {formatCurrency(prize.amount)} {prize.currency}
          </p>
          <p className="font-montserrat text-sm font-bold leading-5 text-white">
            {prize.label}
          </p>
        </div>
      ))}
    </div>
  );
}
