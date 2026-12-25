import { Field } from "../Field.jsx";

export function ConnectionField(props) {
  return (
    <Field
      variant="inset"
      scale="tall"
      rounded="lg"
      layout="plain"
      {...props}
    />
  );
}
