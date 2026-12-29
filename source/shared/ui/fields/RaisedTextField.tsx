import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Field, type FieldProps } from "../Field.tsx";

export function RaisedTextField(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      scale="field"
      layout="none"
      {...props}
      className={joinClassNames("rounded-md", props.className)}
    />
  );
}
