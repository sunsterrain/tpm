import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function UnsyncedChatsList(props: StackProps) {
  return (
    <Stack
      layout="column"
      overflow="yAuto"
      className="max-h-[50vh] overflow-x-hidden -mx-2"
      {...props}
    />
  );
}

export function UnsyncedChatsChatItem(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="plainRow"
      padding="iconMd"
      align="start"
      group
      spaceX="2"
      className="hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

export function NewChatText(props: TextProps) {
  return <Text flex column fullWidth minZero {...props} />;
}
