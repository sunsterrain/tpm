import { Text } from "../../../shared/ui/Text.jsx";

export function ModelSectionHeading({ children }) {
  return (
    <Text as="h4" tone="strong" scale="sm" weight="semibold" antialiased>
      {children}
    </Text>
  );
}
