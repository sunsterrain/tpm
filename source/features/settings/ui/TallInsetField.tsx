import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";

export function TallInsetField(props: FieldProps) {
  return (
    <Field
      variant="insetSelect"
      scale="selectTall"
      layout="plain"
      className="rounded-lg"
      {...props}
    />
  );
}
