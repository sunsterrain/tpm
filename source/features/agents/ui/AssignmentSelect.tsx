import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function AssignmentSelect(props: FieldProps) {
  return (
    <SelectField
      variant="raisedLight"
      scale="selectLoose"
      layout="animated"
      className="rounded-md"
      {...props}
    />
  );
}
