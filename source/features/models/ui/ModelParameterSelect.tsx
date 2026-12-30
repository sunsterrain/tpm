import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ModelParameterSelect({ className, ...props }: FieldProps) {
  return (
    <SelectField
      variant="ringSlate"
      scale="selectRoomy"
      layout="borderless"
      className={joinClassNames("rounded-lg", className)}
      {...props}
    />
  );
}
