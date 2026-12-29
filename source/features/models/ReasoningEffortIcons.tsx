import { BoltPlusIcon } from "../../shared/icons/BoltPlusIcon.tsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";

export function CountIcon({ count, icon }: { count: any; icon: string | undefined }) {
  if (icon === "bolt") {
    return <LightningBoltIcon width="18px" height="18px" />;
  }
  if (icon === "bolt-plus") {
    return <BoltPlusIcon width="18px" height="18px" />;
  }
  return (
    <InlineRow column w="18px">
      {Array.from({
        length: count,
      }).map((item, index) => (
        <ChevronUpIcon my="-8px" firstMt="0" lastMb="0" width="12px" height="12px" key={index} />
      ))}
    </InlineRow>
  );
}
