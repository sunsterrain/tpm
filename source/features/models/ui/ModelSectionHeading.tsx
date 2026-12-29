import { Text } from "../../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

export function ModelSectionHeading({ children }: { children: ReactNode }) {
  return (
    <Text as="h4" tone="strong" scale="sm" weight="semibold" antialiased>
      {children}
    </Text>
  );
}
