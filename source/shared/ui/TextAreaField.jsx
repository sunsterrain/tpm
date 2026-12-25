import { Field } from "./Field.jsx";

// A multi-line text field.
// Every other prop goes to Field.
export function TextAreaField(props) {
  return <Field as="textarea" {...props} />;
}
