import { Stack } from "../../components/ui/Stack.jsx";

export function ImportFailureMessage(props) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      padding="8"
      textAlign="center"
      textSize="sm"
      tone="grayMuted"
      {...props}
    />
  );
}

export function DynamicImportLoading(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      padding="8"
      tone="grayFaint"
      {...props}
    />
  );
}
