import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ContextLengthLimitButtonFrame(props: ButtonProps) {
  return (
    <Button scale="xs" tone="captionGray" underlineOnHover className="italic text-end" {...props} />
  );
}

export function ContextLengthLimitSection(props: StackProps) {
  return <Stack textSize="xl" weight="bold" textAlign="center" mb="4" {...props} />;
}
