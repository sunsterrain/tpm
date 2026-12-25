import { Text } from "../../../shared/ui/Text.jsx";

export function RequiredLabel({ children, ...props }) {
  return (
    <label {...props}>
      {children} <Text tone="error">*</Text>
    </label>
  );
}
