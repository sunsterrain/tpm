import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ChatOnlyChangesNote(props: StackProps) {
  return (
    <CenteredRow
      mx="auto"
      px="3"
      py="1"
      className="bg-yellow-300"
      rounded="full"
      textSize="xs"
      fitWidth
      extraClassName="text-yellow-900"
      mt="2"
      {...props}
    />
  );
}

export function InitialSystemInstructionSection(props: StackProps) {
  return <Stack layout="block" textSize="sm" weight="medium" leading="6" {...props} />;
}

export function NewSystemInstructionTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="ringed"
      scale="selectCompact"
      layout="borderless"
      rounded="md"
      fill="zincDeepDark"
      mt="2"
      disabledTone="gray"
      className="dark:ring-gray-500 dark:focus:ring-blue-500"
      {...props}
    />
  );
}

export function SaveModelSettingsButton(props: ComponentProps<typeof ActionButton>) {
  return <ActionButton gap="space1" transition="colors" wrap="nowrap" disabledCursor {...props} />;
}
