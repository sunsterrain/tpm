import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function InsetTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="insetSelect"
      rounded="xl"
      layout="plain"
      fullWidth
      text="base"
      p="3"
      {...props}
    />
  );
}
