import { Field } from "../Field.jsx";

export function CheckboxField(props) {
  return (
    <Field
      focusLine="none"
      variant="soft"
      scale="box"
      rounded="lg"
      layout="none"
      plainLook
      {...props}
    />
  );
}
