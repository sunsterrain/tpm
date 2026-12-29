import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function AttachmentNameLabel(props: TextProps) {
  return <Text layout="inlineFlex" alignItems="center" gap="1" tone="grayMuted" {...props} />;
}
