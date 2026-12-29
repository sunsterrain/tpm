import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function TallInsetField(props: FieldProps) {
  return <Field variant="insetSelect" scale="selectTall" rounded="lg" layout="plain" {...props} />;
}
