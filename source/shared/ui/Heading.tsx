import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A section heading; `level` picks h1 to h6.
// Every other prop goes to Text.
export function Heading({ level = 2, ...props }: Omit<TextProps, "level"> & { level?: number }) {
  return <Text as={("h" + level) as any} {...props} />;
}
