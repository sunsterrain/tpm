import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { FillSecondaryfillView5 } from "../ChatPage.jsx";
import { FillSecondaryfillView } from "../ProviderSettings.jsx";
import { Text } from "../components/ui/Text.jsx";
export function EffortView({ effort }) {
  if (!effort) return null;
  if (effort === "xhigh")
    return (
      <Text
        layout="row"
        position="absolute"
        className="bottom-0.5 end-0.5 flex-col"
      >
        <FillSecondaryfillView width="12px" height="12px" />
      </Text>
    );
  if (effort === "max")
    return (
      <Text
        layout="row"
        position="absolute"
        className="bottom-0.5 end-0.5 flex-col"
      >
        <FillSecondaryfillView5 width="12px" height="12px" />
      </Text>
    );
  let value = {
    low: 1,
    medium: 2,
    high: 3,
  }[effort];
  return value ? (
    <Text
      layout="row"
      position="absolute"
      className="bottom-0.5 end-0.5 flex-col"
    >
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
    </Text>
  ) : null;
}
