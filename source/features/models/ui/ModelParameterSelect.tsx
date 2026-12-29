import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function ModelParameterSelect(props: FieldProps) {
  return (
    <SelectField
      variant="ringSlate"
      scale="selectRoomy"
      layout="borderless"
      className="rounded-lg"
      {...props}
    />
  );
}
