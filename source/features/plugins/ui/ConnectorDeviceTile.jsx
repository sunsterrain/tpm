import { Stack } from "../../../shared/ui/Stack.jsx";

export function ConnectorDeviceTile(props) {
  return (
    <Stack
      box="14"
      layout="row"
      align="center"
      justify="center"
      padding="3"
      rounded="lg"
      bordered
      shrinkNone
      className="sm:w-16 sm:h-16"
      {...props}
    />
  );
}
