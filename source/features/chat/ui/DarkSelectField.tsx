import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function DarkSelectField(props: FieldProps) {
  return (
    <SelectField
      variant="dark"
      layout="flat"
      className="rounded-xl py-2 text-base ps-4 pe-2 leading-normal"
      {...props}
    />
  );
}
