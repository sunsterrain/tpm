import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function InlineRowColumn(props) {
  return <Column cursor="default" padding="6" textSize="sm" gap="4" fullHeight {...props} />;
}

export function ComparisonAnswerColumn(props) {
  return <Text flex column gap="2" position="relative" {...props} />;
}

export function ComparisonAvatar({ selected, ...props }) {
  return (
    <Text
      box="8"
      noShrink
      block
      rounded="full"
      position="relative"
      layer="10"
      overflowHidden
      className={selected ? "ring-1 ring-green-500 ring-offset-2 scale-125" : "scale-100"}
      {...props}
    />
  );
}

export function ComparisonDivider(props) {
  return <Text block fill="inkSoft" fullHeight className="w-px" {...props} />;
}

export function ComparisonModelLogo(props) {
  return <Text box="4" rounded="full" extraClassName="overflow-hidden" noShrink block {...props} />;
}
