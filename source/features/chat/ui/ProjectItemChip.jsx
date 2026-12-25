import { Text } from "../../../shared/ui/Text.jsx";

export function ProjectItemChip(props) {
  return (
    <Text
      inlineBlock
      px="2"
      py="0.5"
      rounded="md"
      fill="slate"
      scale="xs"
      tone="body"
      truncate
      extraClassName="max-w-[285px]"
      {...props}
    />
  );
}
