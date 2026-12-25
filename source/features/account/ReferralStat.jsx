import { ReferralStatCard } from "./AccountElements.jsx";
import { ReferralStatLabel } from "./AccountElements.jsx";
import { ReferralStatValue } from "./AccountElements.jsx";

export function ReferralStat({ label, friendsPurchased }) {
  return (
    <ReferralStatCard>
      <ReferralStatLabel>{label}</ReferralStatLabel>
      <ReferralStatValue>{friendsPurchased}</ReferralStatValue>
    </ReferralStatCard>
  );
}
