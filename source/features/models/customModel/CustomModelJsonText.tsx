import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function CustomModelJsonText(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft10"
      layout="filledInset"
      rounded="xl"
      fullWidth
      text="sm"
      leading="6"
      block
      mono
      className="p-4 placeholder:opacity-50"
      {...props}
    />
  );
}
