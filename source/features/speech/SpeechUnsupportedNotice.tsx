import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function SpeechUnsupportedNotice(props: StackProps) {
  return (
    <Box padding="4" textAlign="center" tone="captionGray" className="text-red-500" {...props} />
  );
}
