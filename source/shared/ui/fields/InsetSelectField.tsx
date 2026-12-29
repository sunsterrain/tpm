import { joinClassNames } from "../../utils/joinClassNames.ts";
import { SelectField } from "../SelectField.tsx";
import type { FieldProps } from "../Field.tsx";

export function InsetSelectField(props: FieldProps) {
  return (
    <SelectField
      variant="insetSelect"
      scale="selectTall"
      layout="plain"
      {...props}
      className={joinClassNames("rounded-lg", props.className)}
    />
  );
}
