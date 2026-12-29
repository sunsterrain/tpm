import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function GraySmallNoteColumn(props: StackProps) {
  return <Column align="start" justify="start" gap="4" fullHeight {...props} />;
}

export function SetupMcpConnectorSection(props: StackProps) {
  return (
    <Stack growToFill layout="row" align="center" justify="start" fullWidth py="10" {...props} />
  );
}
