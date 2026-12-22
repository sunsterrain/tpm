import { Text } from "./Text.jsx";

// A section heading; `level` picks h1 to h6.
// Every other prop goes to Text.
export function Heading({ level = 2, ...props }) {
  return <Text as={"h" + level} {...props} />;
}
