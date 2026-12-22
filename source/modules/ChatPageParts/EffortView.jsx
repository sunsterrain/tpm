import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "../ChatPage.jsx";
import { FillSecondaryfillView } from "../ProviderSettings.jsx";
import { CornerBadgeStack } from "../components/common/CornerBadgeStack.jsx";
export function EffortView({ effort }) {
  if (!effort) return null;
  if ("xhigh" === effort)
    return (
      <CornerBadgeStack>
        <FillSecondaryfillView width="12px" height="12px" />
      </CornerBadgeStack>
    );
  if ("max" === effort)
    return (
      <CornerBadgeStack>
        <FillSecondaryfillView5 width="12px" height="12px" />
      </CornerBadgeStack>
    );
  let value = {
    low: 1,
    medium: 2,
    high: 3,
  }[effort];
  return value ? (
    <CornerBadgeStack>
      {Array.from({
        length: value,
      }).map((item, index) => (
        <ChevronUpIcon
          className="-my-[4px] first:mt-0 last:mb-0"
          width="12px"
          height="12px"
          key={index}
        />
      ))}
    </CornerBadgeStack>
  ) : null;
}
