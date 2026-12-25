import { Text } from "../Text.jsx";

export function RequiredLabel({ children, ...props }) {
  return (
    <label {...props}>
      {children} <Text tone="error">*</Text>
    </label>
  );
}
