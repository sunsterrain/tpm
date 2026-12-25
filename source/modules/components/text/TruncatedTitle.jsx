import { Text } from "../ui/Text.jsx";

export function TruncatedTitle(props) {
  return (
    <Text scale="sm" weight="semibold" tone="strong" truncate {...props} />
  );
}
