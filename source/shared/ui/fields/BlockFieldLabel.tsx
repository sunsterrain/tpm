import { FieldLabel } from "../FieldLabel.tsx";
import type { FieldLabelProps } from "../FieldLabel.tsx";

export function BlockFieldLabel(props: FieldLabelProps) {
  return <FieldLabel layout="block" scale="sm" weight="medium" leading="6" {...props} />;
}
