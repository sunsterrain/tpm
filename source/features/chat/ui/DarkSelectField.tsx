import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function DarkSelectField(props: FieldProps) {
  return (
    <SelectField
      variant="dark"
      rounded="xl"
      layout="flat"
      padding="y2"
      text="base"
      ps="4"
      pe="2"
      leading="normal"
      {...props}
    />
  );
}
