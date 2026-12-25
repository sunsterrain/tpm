import { Field } from "../ui/Field.jsx";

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
