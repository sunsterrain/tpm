import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function OauthDebugLogsNote(props: TextProps) {
  return <Text block mt="1" scale="sm" className="text-amber-700 dark:text-amber-400" {...props} />;
}
