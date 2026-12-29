import { Button } from "../../../shared/ui/Button.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MessagesWillBeQueuedSection(props: StackProps) {
  return (
    <Stack
      ringLine="slate"
      tone="strong"
      fill="main"
      layout="inline"
      justify="start"
      gap="2"
      fullWidth
      padding="3"
      rounded="xl"
      mb="2"
      antialiased
      className="ring-inset"
      {...props}
    />
  );
}

export function ChatInputQueueDisableButton(props: ButtonProps) {
  return (
    <Button
      weight="semibold"
      tone="red"
      underlineOnHover
      className="dark:text-red-500"
      {...props}
    />
  );
}
