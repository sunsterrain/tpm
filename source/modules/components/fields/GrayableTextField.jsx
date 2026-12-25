import { Field } from "../ui/Field.jsx";

export function GrayableTextField(props) {
  return (
    <Field
      variant="raisedLight"
      scale="field"
      rounded="md"
      layout="none"
      disabledTone="gray"
      {...props}
    />
  );
}
