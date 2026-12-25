import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "./ReasoningEffortIcons.jsx";
import { UndoArrowIcon } from "../providers/ProviderSettingsIcons.jsx";
import { EffortBadgeBars } from "./EffortBadgeBars.jsx";

export function ReasoningEffortBadge({ effort }) {
  if (!effort) return null;
  if (effort === "xhigh")
    return (
      <EffortBadgeBars>
        <UndoArrowIcon width="12px" height="12px" />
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
