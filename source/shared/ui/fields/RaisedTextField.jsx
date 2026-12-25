import { Field } from "../Field.jsx";

export function RaisedTextField(props) {
  return (
    <Field
      variant="raisedLight"
      scale="field"
      rounded="md"
      layout="none"
      {...props}
    />
  );
}
