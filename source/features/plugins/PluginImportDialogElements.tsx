import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PluginAlreadyInstalledWarning(props: TextProps) {
  return <Text block mt="2" tone="warning" scale="sm" {...props} />;
}
