import { Label } from "../components/ui/Label.jsx";

export function SwitchLabel(props) {
  return (
    <Label
      layout="inline"
      align="center"
      justify="start"
      fullWidth
      shrinkNone
      {...props}
    />
  );
}
