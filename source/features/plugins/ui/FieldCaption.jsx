import { FormLabel } from "../../../shared/ui/FormLabel.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function FieldCaption({ label, children }) {
  return (
    <Text block>
      <FormLabel as="span">{label}</FormLabel>
      <Text block mt="1" look="muted">
        {children}
      </Text>
    </Text>
  );
}
