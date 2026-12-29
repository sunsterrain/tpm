import { Field } from "../Field.tsx";
import type { FieldProps } from "../Field.tsx";

export function CheckboxField(props: FieldProps) {
  return (
    <Field
      focusLine="none"
      variant="soft"
      scale="box"
      rounded="lg"
      layout="none"
      plainLook
      {...props}
    />
  );
}
