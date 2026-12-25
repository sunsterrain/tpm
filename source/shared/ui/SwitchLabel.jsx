import { Label } from "./Label.jsx";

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
