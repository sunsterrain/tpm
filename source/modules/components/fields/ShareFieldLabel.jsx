import { FieldLabel } from "../ui/FieldLabel.jsx";

export function ShareFieldLabel(props) {
  return (
    <FieldLabel
      className="mb-1.5"
      layout="block"
      scale="sm"
      weight="medium"
      {...props}
    />
  );
}
