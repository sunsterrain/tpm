import { SelectField } from "../SelectField.tsx";
import type { FieldProps } from "../Field.tsx";

export function InsetSelectField(props: FieldProps) {
  return (
    <SelectField variant="insetSelect" scale="selectTall" rounded="lg" layout="plain" {...props} />
  );
}
