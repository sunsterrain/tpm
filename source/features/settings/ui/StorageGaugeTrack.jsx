import { Stack } from "../../../shared/ui/Stack.jsx";

export function StorageGaugeTrack(props) {
  return (
    <Stack
      my="2"
      className="h-4"
      fullWidth
      extraClassName="bg-green-500"
      rounded="lg"
      overflow="hidden"
      position="relative"
      {...props}
    />
  );
}
