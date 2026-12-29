import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function OutputCustomInstructionsSettingTitle(props: FieldLabelProps) {
  return <FieldLabel tone="strong" scale="base" weight="semibold" leading="normal" {...props} />;
}
