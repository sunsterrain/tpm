import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Field, type FieldProps } from "../Field.tsx";

export function CheckboxField(props: FieldProps) {
  return (
    <Field
      variant="soft"
      scale="box"
      layout="none"
      {...props}
      className={joinClassNames(
        "focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:outline-none rounded-lg appearance-none",
        props.className,
      )}
    />
  );
}
