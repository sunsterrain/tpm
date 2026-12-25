import { Stack } from "../ui/Stack.jsx";

export function ComboboxOptionTitle(props) {
  return (
    <Stack
      tone="strong"
      textSize="base"
      weight="normal"
      extraClassName="leading-normal"
      shrinkNone
      truncate
      fitWidth
      {...props}
    />
  );
}
