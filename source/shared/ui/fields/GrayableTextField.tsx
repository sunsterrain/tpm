import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Field, type FieldProps } from "../Field.tsx";

export function GrayableTextField(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      scale="field"
      layout="none"
      {...props}
      className={joinClassNames("rounded-md disabled:text-gray-500", props.className)}
    />
  );
}
