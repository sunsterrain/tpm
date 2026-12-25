import { FieldLabel } from "../ui/FieldLabel.jsx";

export function FormFieldLabel(props) {
  return (
    <FieldLabel
      layout="block"
      scale="sm"
      weight="medium"
      className="mb-1"
      {...props}
    />
  );
}
