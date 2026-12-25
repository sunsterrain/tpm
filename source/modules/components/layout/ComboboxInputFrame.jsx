import { Stack } from "../ui/Stack.jsx";

export function ComboboxInputFrame(props) {
  return (
    <Stack
      fullWidth
      layout="inline"
      align="center"
      position="relative"
      className="h-[44px]"
      {...props}
    />
  );
}
