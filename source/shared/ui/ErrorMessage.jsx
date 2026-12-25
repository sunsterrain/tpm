import { Text } from "./Text.jsx";

// A paragraph that reports an error.
// Every other prop goes to Text.
export function ErrorMessage({ scale = "sm", ...props }) {
  return <Text as="p" tone="error" scale={scale} {...props} />;
}
