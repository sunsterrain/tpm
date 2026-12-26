import { Text } from "../../../shared/ui/Text.jsx";

export function ModelFieldLabel({ children }) {
  return (
    <Text as="label" look="fieldLabel" mb="2" antialiased leading="5">
      {children}
    </Text>
  );
}
