import { Field } from "../ui/Field.jsx";

export function RoomyTextField(props) {
  return (
    <Field
      variant="raisedLight"
      scale="roomy"
      rounded="md"
      layout="animated"
      focusLineDark="blue"
      {...props}
    />
  );
}
