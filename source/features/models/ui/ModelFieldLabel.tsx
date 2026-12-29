import { Text } from "../../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

export function ModelFieldLabel({ children }: { children: ReactNode }) {
  return (
    <Text as="label" look="fieldLabel" mb="2" antialiased leading="5">
      {children}
    </Text>
  );
}
