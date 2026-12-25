import { FieldLabel } from "../ui/FieldLabel.jsx";

export function ProviderCardLabel(props) {
  return (
    <FieldLabel
      className="min-w-0"
      truncate
      scale="sm"
      weight="semibold"
      {...props}
    />
  );
}
