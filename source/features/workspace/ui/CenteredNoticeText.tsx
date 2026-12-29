import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function CenteredNoticeText(props: StackProps) {
  return (
    <Stack weight="medium" textAlign="center" tone="grayPlain" maxWidth="md" mx="auto" {...props} />
  );
}
