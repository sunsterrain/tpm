import { ReferralStatCard } from "./AccountElements.tsx";
import { ReferralStatLabel } from "./AccountElements.tsx";
import { ReferralStatValue } from "./AccountElements.tsx";

export function ReferralStat({
  label,
  friendsPurchased,
}: {
  label: string;
  friendsPurchased: string;
}) {
  return (
    <ReferralStatCard>
      <ReferralStatLabel>{label}</ReferralStatLabel>
      <ReferralStatValue>{friendsPurchased}</ReferralStatValue>
    </ReferralStatCard>
  );
}
