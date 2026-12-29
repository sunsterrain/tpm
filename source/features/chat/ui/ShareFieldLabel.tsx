import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function ShareFieldLabel(props: FieldLabelProps) {
  return <FieldLabel className="mb-1.5" layout="block" scale="sm" weight="medium" {...props} />;
}
