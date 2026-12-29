import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function RoomyTextField(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      scale="roomy"
      rounded="md"
      layout="animated"
      focusLineDark="blue"
      {...props}
    />
  );
}
