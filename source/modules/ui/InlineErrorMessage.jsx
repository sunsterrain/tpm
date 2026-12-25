import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function InlineErrorMessage({ message }) {
  return (
    <Stack
      tone="dangerSoft"
      layout="row"
      align="start"
      gap="2"
      rounded="lg"
      textSize="sm"
      px="3"
      py="2"
      bordered
      line="danger"
      fill="danger"
      className="dark:border-red-700/50 dark:bg-red-900/30"
    >
      <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" />
      <Paragraph wrapText="keepAndWrap">{message}</Paragraph>
    </Stack>
  );
}
