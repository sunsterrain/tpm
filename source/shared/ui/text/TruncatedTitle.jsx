import { Text } from "../Text.jsx";

export function TruncatedTitle(props) {
  return (
    <Text scale="sm" weight="semibold" tone="strong" truncate {...props} />
  );
}
