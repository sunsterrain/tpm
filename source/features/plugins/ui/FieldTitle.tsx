import { Text } from "../../../shared/ui/Text.tsx";
import { BlockFieldLabel } from "../../../shared/ui/fields/BlockFieldLabel.tsx";
import type { ReactNode } from "react";

export function FieldTitle({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <BlockFieldLabel>{label}</BlockFieldLabel>
      <Text as="div" scale="xs" tone="soft">
        {children}
      </Text>
    </div>
  );
}
