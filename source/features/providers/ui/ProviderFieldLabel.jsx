import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";

export function ProviderFieldLabel(props) {
  return (
    <FieldLabel
      tone="strong"
      scale="sm"
      weight="semibold"
      leading="5"
      className="antialiased"
      {...props}
    />
  );
}
