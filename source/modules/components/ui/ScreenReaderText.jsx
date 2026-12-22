import { Text } from "./Text.jsx";

// Text that only screen readers announce.
// Every other prop goes to Text.
export function ScreenReaderText(props) {
  return <Text srOnly {...props} />;
}
