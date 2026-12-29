import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function SliderFieldLabel(props: FieldLabelProps) {
  return <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2" {...props} />;
}
