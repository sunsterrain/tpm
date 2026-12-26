import { BoltPlusIcon } from "../../shared/icons/BoltPlusIcon.jsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";

export function CountIcon({ count, icon }) {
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
