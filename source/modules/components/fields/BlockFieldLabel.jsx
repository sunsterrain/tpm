import { FieldLabel } from "../ui/FieldLabel.jsx";

export function BlockFieldLabel(props) {
  return (
    <FieldLabel
      layout="block"
      scale="sm"
      weight="medium"
      leading="6"
      {...props}
    />
  );
}
