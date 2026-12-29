import { joinClassNames } from "../../utils/joinClassNames.ts";
import { SelectField } from "../SelectField.tsx";
import type { FieldProps } from "../Field.tsx";

export function CompactSelectField(props: FieldProps) {
  return (
    <SelectField
      variant="ringGray"
      scale="selectCompact"
      layout="borderless"
      {...props}
      className={joinClassNames("rounded-md", props.className)}
    />
  );
}
