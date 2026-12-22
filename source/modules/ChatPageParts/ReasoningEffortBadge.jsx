import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "../ChatPage.jsx";
import { FillSecondaryfillView } from "../ProviderSettings.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function ReasoningEffortBadge({ effort }) {
  if (!effort) return null;
  if (effort === "xhigh")
    return (
      <InlineRow position="absolute" className="bottom-0.5 end-0.5 flex-col">
        <FillSecondaryfillView width="12px" height="12px" />
      </InlineRow>
    );
  if (effort === "max")
    return (
      <InlineRow position="absolute" className="bottom-0.5 end-0.5 flex-col">
        <FillSecondaryfillView5 width="12px" height="12px" />
      </InlineRow>
    );
  const length = {
    low: 1,
    medium: 2,
    high: 3,
  }[effort];
  if (length) {
    return (
      <InlineRow position="absolute" className="bottom-0.5 end-0.5 flex-col">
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
      </InlineRow>
    );
  }
  return null;
}
