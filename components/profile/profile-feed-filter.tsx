"use client";

import { useRouter, useSearchParams } from "next/navigation";
import SelectDropdown from "@/components/ui/select-dropdown";

interface ProfileFeedFilterProps {
  sentLabel: string;
  receivedLabel: string;
}

/** Sent/Received switch for the profile Kudos feed (state in ?view=). */
export default function ProfileFeedFilter({ sentLabel, receivedLabel }: ProfileFeedFilterProps) {
  const router = useRouter();
  const params = useSearchParams();
  const current = params.get("view") === "received" ? receivedLabel : sentLabel;

  return (
    <SelectDropdown
      key={current}
      options={[sentLabel, receivedLabel]}
      defaultValue={current}
      onChange={(v) =>
        router.push(`/profile?view=${v === receivedLabel ? "received" : "sent"}`, { scroll: false })
      }
    />
  );
}
