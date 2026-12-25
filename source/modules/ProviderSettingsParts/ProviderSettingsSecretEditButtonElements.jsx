import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function SavedSecretRow(props) {
  return (
    <Stack
      fill="gray"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      h="11"
      className="text-neutral-400 dark:text-neutral-500"
      {...props}
    />
  );
}

export function MaskedSecretText(props) {
  return <Text minZero grow truncate scale="sm" tone="strong" {...props} />;
}
