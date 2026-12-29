import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { BoltPlusIcon } from "../../shared/icons/BoltPlusIcon.tsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function EffortBadgeBars(props: TextProps) {
  return <InlineRow position="absolute" column className="bottom-0.5 end-0.5" {...props} />;
}

export function ReasoningEffortBadge({ effort }: { effort: any }) {
  if (!effort) return null;
  if (effort === "xhigh")
    return (
      <EffortBadgeBars>
        <LightningBoltIcon width="12px" height="12px" />
      </EffortBadgeBars>
    );
  if (effort === "max")
    return (
      <EffortBadgeBars>
        <BoltPlusIcon width="12px" height="12px" />
      </EffortBadgeBars>
    );
  const length = (
    {
      low: 1,
      medium: 2,
      high: 3,
    } as Record<string, any>
  )[effort];
  if (length) {
    return (
      <EffortBadgeBars>
        {Array.from({
          length,
        }).map((item, index) => (
          <ChevronUpIcon my="-4px" firstMt="0" lastMb="0" width="12px" height="12px" key={index} />
        ))}
      </EffortBadgeBars>
    );
  }
  return null;
}
