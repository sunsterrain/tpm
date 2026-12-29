import { FormLabel } from "../../../shared/ui/FormLabel.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

export function FieldCaption({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <Text block>
      <FormLabel as="span">{label}</FormLabel>
      <Text block mt="1" look="muted">
        {children}
      </Text>
    </Text>
  );
}
