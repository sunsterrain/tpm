import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ModelOptionTitle(props: TextProps) {
  return (
    <Text
      block
      truncate
      weight="normal"
      className="group-data-[selected]:font-semibold"
      {...props}
    />
  );
}

export function ModelOptionCheck(props: TextProps) {
  return (
    <Text
      layout="row"
      tone="accentLight"
      position="absolute"
      edges="row"
      ps="1.5"
      insetTo="start"
      {...props}
    />
  );
}
