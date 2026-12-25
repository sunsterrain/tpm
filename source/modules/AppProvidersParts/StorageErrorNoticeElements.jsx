import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function UnexpectedStorageErrorSection(props) {
  return (
    <Stack
      textSize="xl"
      textAlign="center"
      weight="semibold"
      tone="red"
      {...props}
    />
  );
}

export function StorageErrorExplanation(props) {
  return (
    <Box
      line="yellowSoft"
      fill="yellowSoft"
      fullWidth
      padding="3"
      rounded="base"
      textSize="sm"
      textAlign="start"
      bordered
      className="text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
}

export function StorageErrorAdvice(props) {
  return <Stack mt="1" textSize="xs" tone="warningInk" space="2" {...props} />;
}
