import { Text } from "../../components/ui/Text.jsx";

export function VisibilityLoadingText(props) {
  return (
    <Text
      tone="grayMuted"
      layout="inlineRow"
      ms="1"
      className="group-open:hidden sm:ms-2"
      {...props}
    />
  );
}
