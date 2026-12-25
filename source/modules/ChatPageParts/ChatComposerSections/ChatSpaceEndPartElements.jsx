import { CenteredActions } from "../../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function EditMessageLabel(props) {
  return (
    <Stack
      layout="inline"
      align="center"
      justify="center"
      gap="1"
      textSize="xs"
      weight="normal"
      px="3"
      py="1"
      truncate
      fitWidth
      tone="white"
      fill="accent"
      className="rounded-ss-lg rounded-se-lg leading-4"
      {...props}
    />
  );
}

export function DropFilesHereCenteredActions(props) {
  return (
    <CenteredActions
      className="border-dashed border-2 border-gray-500"
      rounded="lg"
      padding="4"
      extraClassName="text-gray-500"
      weight="medium"
      gap="2"
      {...props}
    />
  );
}

export function ComposerHintRow(props) {
  return (
    <CenteredRow
      wrapItems
      tone="captionGray"
      gap="2"
      px="4"
      pb="2"
      {...props}
    />
  );
}
