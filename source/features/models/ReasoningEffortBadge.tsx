import type { ComponentProps } from "react";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { BoltPlusIcon } from "../../shared/icons/BoltPlusIcon.tsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";

function EffortBadgeBars(props: ComponentProps<"span">) {
  return <span className="flex items-center absolute flex-col bottom-0.5 end-0.5" {...props} />;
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
          <ChevronUpIcon
            className="-my-[4px] first:mt-0 last:mb-0"
            width="12px"
            height="12px"
            key={index}
          />
        ))}
      </EffortBadgeBars>
    );
  }
  return null;
}
