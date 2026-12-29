import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function InlineRowColumn(props: StackProps) {
  return <Column cursor="default" padding="6" textSize="sm" gap="4" fullHeight {...props} />;
}

export function ComparisonAnswerColumn(props: TextProps) {
  return <Text flex column gap="2" position="relative" {...props} />;
}

export function ComparisonAvatar({
  selected,
  ...props
}: Omit<TextProps, "selected"> & { selected: boolean }) {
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

export function ComparisonDivider(props: TextProps) {
  return <Text block fill="inkSoft" fullHeight className="w-px" {...props} />;
}

export function ComparisonModelLogo(props: TextProps) {
  return <Text box="4" rounded="full" extraClassName="overflow-hidden" noShrink block {...props} />;
}
