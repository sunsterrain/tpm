import { Field } from "../Field.tsx";
import type { FieldProps } from "../Field.tsx";

export function RaisedTextField(props: FieldProps) {
  return <Field variant="raisedLight" scale="field" rounded="md" layout="none" {...props} />;
}
