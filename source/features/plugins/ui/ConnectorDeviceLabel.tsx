import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ConnectorDeviceLabel(props: TextProps) {
  return <Text scale="xs" tone="gray" weight="medium" layout="center" {...props} />;
}
