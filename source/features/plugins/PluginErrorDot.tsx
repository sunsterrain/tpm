import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PluginErrorDot(props: TextProps) {
  return <Text box="2" rounded="full" fill="redStrong" className="dark:bg-red-500" {...props} />;
}
