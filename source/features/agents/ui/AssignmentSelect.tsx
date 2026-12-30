import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function AssignmentSelect({ className, ...props }: FieldProps) {
  return (
    <SelectField
      variant="raisedLight"
      scale="selectLoose"
      layout="animated"
      className={joinClassNames("rounded-md", className)}
      {...props}
    />
  );
}
