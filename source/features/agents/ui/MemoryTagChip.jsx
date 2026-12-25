import { Text } from "../../../shared/ui/Text.jsx";

export function MemoryTagChip(props) {
  return (
    <Text
      scale="xs"
      weight="medium"
      truncate
      rounded="md"
      px="1.5"
      py="0.5"
      tone="bodyLight"
      fill="slate"
      maxWidth="full"
      {...props}
    />
  );
}
