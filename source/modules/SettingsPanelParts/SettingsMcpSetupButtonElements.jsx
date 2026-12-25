import { Column } from "../components/ui/Column.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function GraySmallNoteColumn(props) {
  return <Column align="start" justify="start" gap="4" fullHeight {...props} />;
}

export function SetupMcpConnectorSection(props) {
  return (
    <Stack
      growToFill
      layout="row"
      align="center"
      justify="start"
      fullWidth
      py="10"
      {...props}
    />
  );
}
