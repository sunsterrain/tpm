import { Button } from "../../components/ui/Button.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function MessagesWillBeQueuedSection(props) {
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

export function ChatInputQueueDisableButton(props) {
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
