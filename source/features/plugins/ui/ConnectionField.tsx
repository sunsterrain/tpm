import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";

export function ConnectionField(props: FieldProps) {
  return (
    <Field
      variant="inset"
      scale="tall"
      layout="plain"
      {...props}
      className={joinClassNames("rounded-lg", props.className)}
    />
  );
}
