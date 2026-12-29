import { SelectField } from "../SelectField.tsx";
import type { FieldProps } from "../Field.tsx";

export function CompactSelectField(props: FieldProps) {
  return (
    <SelectField
      variant="ringGray"
      scale="selectCompact"
      rounded="md"
      layout="borderless"
      {...props}
    />
  );
}
