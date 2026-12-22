import { Field } from "./Field.jsx";

// A horizontal slider.
// Every other prop goes to Field.
export function RangeSlider(props) {
  return <Field scale="slider" variant="filled" rounded="lg" {...props} />;
}
