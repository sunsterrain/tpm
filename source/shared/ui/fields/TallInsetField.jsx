import { Field } from "../Field.jsx";

export function TallInsetField(props) {
  return (
    <Field
      variant="insetSelect"
      scale="selectTall"
      rounded="lg"
      layout="plain"
      {...props}
    />
  );
}
