import { Field } from "./Field.jsx";

// A drop-down list.
// Every other prop goes to Field.
export function SelectField(props) {
  return <Field as="select" {...props} />;
}
