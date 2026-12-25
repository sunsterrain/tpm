import { Field } from "../Field.jsx";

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
