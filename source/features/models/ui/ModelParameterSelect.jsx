import { SelectField } from "../../../shared/ui/SelectField.jsx";

export function ModelParameterSelect(props) {
  return (
    <SelectField
      variant="ringSlate"
      scale="selectRoomy"
      rounded="lg"
      layout="borderless"
      {...props}
    />
  );
}
