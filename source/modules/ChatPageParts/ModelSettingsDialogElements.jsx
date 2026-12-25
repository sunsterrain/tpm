import { ActionButton } from "../components/ui/ActionButton.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";

export function ChatOnlyChangesNote(props) {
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

export function InitialSystemInstructionSection(props) {
  return (
    <Stack
      layout="block"
      textSize="sm"
      weight="medium"
      leading="6"
      {...props}
    />
  );
}

export function NewSystemInstructionTextArea(props) {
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

export function SaveModelSettingsButton(props) {
  return (
    <ActionButton
      gap="space1"
      transition="colors"
      wrap="nowrap"
      disabledCursor
      {...props}
    />
  );
}
