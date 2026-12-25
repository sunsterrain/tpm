import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "../ChatPage.jsx";
import { FillSecondaryfillView } from "../ProviderSettings.jsx";

import { EffortBadgeBars } from "./ReasoningEffortBadgeElements.jsx";
export function ReasoningEffortBadge({ effort }) {
  if (!effort) return null;
  if (effort === "xhigh")
    return (
      <EffortBadgeBars>
        <FillSecondaryfillView width="12px" height="12px" />
      </EffortBadgeBars>
    );
  if (effort === "max")
    return (
      <EffortBadgeBars>
        <FillSecondaryfillView5 width="12px" height="12px" />
      </EffortBadgeBars>
    );
  const length = {
    low: 1,
    medium: 2,
    high: 3,
  }[effort];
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
