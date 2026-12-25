import { SelectField } from "../../../shared/ui/SelectField.jsx";

export function DarkSelectField(props) {
  return (
    <SelectField
      variant="dark"
      rounded="xl"
      layout="flat"
      padding="y2"
      text="base"
      ps="4"
      pe="2"
      leading="normal"
      {...props}
    />
  );
}
