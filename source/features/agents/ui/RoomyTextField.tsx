import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";

export function RoomyTextField(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      scale="roomy"
      layout="animated"
      {...props}
      className={joinClassNames("rounded-md dark:focus:border-blue-500", props.className)}
    />
  );
}
