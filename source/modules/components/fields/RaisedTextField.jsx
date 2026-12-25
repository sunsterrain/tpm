import { Field } from "../ui/Field.jsx";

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
