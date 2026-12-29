import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function FeatureMarkSlot(props: TextProps) {
  return <Text layout="inlineFlex" noShrink justify="center" alignItems="center" {...props} />;
}
