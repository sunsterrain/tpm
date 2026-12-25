import { Text } from "../ui/Text.jsx";

export function OptionTitle(props) {
  return (
    <Text tone="strong" truncate block antialiased scale="base" {...props} />
  );
}
