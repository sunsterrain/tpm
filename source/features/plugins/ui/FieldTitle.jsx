import { Text } from "../../../shared/ui/Text.jsx";
import { BlockFieldLabel } from "../../../shared/ui/fields/BlockFieldLabel.jsx";

export function FieldTitle({ label, children }) {
  return (
    <div>
      <BlockFieldLabel>{label}</BlockFieldLabel>
      <Text as="div" scale="xs" tone="soft">
        {children}
      </Text>
    </div>
  );
}
