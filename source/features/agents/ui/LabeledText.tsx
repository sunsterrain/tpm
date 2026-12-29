import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import { PreLineText } from "./PreLineText.tsx";
import type { ReactNode } from "react";

export function LabeledText({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <FieldLabel scale="base" weight="semibold">
        {label}
      </FieldLabel>
      <PreLineText>{children}</PreLineText>
    </div>
  );
}
