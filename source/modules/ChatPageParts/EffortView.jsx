import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "../ChatPage.jsx";
import { FillSecondaryfillView } from "../ProviderSettings.jsx";
export function EffortView({ effort }) {
  if (!effort) return null;
  if ("xhigh" === effort)
    return (
      <span className="absolute bottom-0.5 end-0.5 flex flex-col items-center">
        <FillSecondaryfillView width="12px" height="12px" />
      </span>
    );
  if ("max" === effort)
    return (
      <span className="absolute bottom-0.5 end-0.5 flex flex-col items-center">
        <FillSecondaryfillView5 width="12px" height="12px" />
      </span>
    );
  let value = {
    low: 1,
    medium: 2,
    high: 3,
  }[effort];
  return value ? (
    <span className="absolute bottom-0.5 end-0.5 flex flex-col items-center">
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
    </span>
  ) : null;
}
