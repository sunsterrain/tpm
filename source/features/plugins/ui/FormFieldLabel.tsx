import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function FormFieldLabel(props: FieldLabelProps) {
  return <FieldLabel layout="block" scale="sm" weight="medium" className="mb-1" {...props} />;
}
