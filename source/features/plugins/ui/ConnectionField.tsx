import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function ConnectionField(props: FieldProps) {
  return <Field variant="inset" scale="tall" rounded="lg" layout="plain" {...props} />;
}
