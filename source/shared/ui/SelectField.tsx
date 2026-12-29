import { Field, type FieldProps } from "./Field.tsx";

// A drop-down list.
// Every other prop goes to Field.
export function SelectField(props: FieldProps) {
  return <Field as="select" {...props} />;
}
