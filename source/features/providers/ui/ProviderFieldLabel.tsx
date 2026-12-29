import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function ProviderFieldLabel(props: FieldLabelProps) {
  return (
    <FieldLabel
      tone="strong"
      scale="sm"
      weight="semibold"
      leading="5"
      className="antialiased"
      {...props}
    />
  );
}
