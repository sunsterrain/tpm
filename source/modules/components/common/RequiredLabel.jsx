// A label whose text ends in a red required star.
import { Text } from "../ui/Text.jsx";
export function RequiredLabel({ children, ...props }) {
  return (
    <label {...props}>
      {children} <Text tone="error">*</Text>
    </label>
  );
}
