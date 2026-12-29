import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

export function ProviderCardLabel(props: FieldLabelProps) {
  return <FieldLabel className="min-w-0" truncate scale="sm" weight="semibold" {...props} />;
}
