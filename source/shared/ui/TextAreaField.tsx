import { Field } from "./Field.tsx";
import type { FieldProps } from "./Field.tsx";

// A multi-line text field.
// Every other prop goes to Field.
export function TextAreaField(props: FieldProps) {
  return <Field as="textarea" {...props} />;
}
