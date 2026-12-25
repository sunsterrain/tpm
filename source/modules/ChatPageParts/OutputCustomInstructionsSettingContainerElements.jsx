import { FieldLabel } from "../components/ui/FieldLabel.jsx";

export function OutputCustomInstructionsSettingTitle(props) {
  return (
    <FieldLabel
      tone="strong"
      scale="base"
      weight="semibold"
      leading="normal"
      {...props}
    />
  );
}
