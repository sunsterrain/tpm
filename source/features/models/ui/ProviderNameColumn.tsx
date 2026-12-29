import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ProviderNameColumn(props: TextProps) {
  return <Text grow gap="0.5" flex column truncate extraClassName="items-start" {...props} />;
}
