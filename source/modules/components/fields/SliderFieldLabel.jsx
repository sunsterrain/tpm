import { FieldLabel } from "../ui/FieldLabel.jsx";

export function SliderFieldLabel(props) {
  return (
    <FieldLabel
      weight="semibold"
      fixed
      layout="rowBetween"
      gap="2"
      {...props}
    />
  );
}
