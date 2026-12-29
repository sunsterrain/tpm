import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { ReactNode } from "react";

interface NameFieldLabelProps {
  "data-element-id": string;
  label: ReactNode;
  children: ReactNode;
}

export function NameFieldLabel({
  "data-element-id": elementId,
  label,
  children,
}: NameFieldLabelProps) {
  return (
    <FieldLabel
      data-element-id={elementId}
      htmlFor="name"
      tone="strong"
      scale="base"
      weight="semibold"
      layout="rowStart"
      gap="2"
      leading="normal"
    >
      <span>{label}</span>
      {children}
    </FieldLabel>
  );
}
