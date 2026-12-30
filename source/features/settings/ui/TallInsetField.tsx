import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TallInsetField({ className, ...props }: FieldProps) {
  return (
    <Field
      variant="insetSelect"
      scale="selectTall"
      layout="plain"
      className={joinClassNames("rounded-lg", className)}
      {...props}
    />
  );
}
