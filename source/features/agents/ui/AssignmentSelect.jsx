import { SelectField } from "../../../shared/ui/SelectField.jsx";

export function AssignmentSelect(props) {
  return (
    <SelectField
      variant="raisedLight"
      scale="selectLoose"
      rounded="md"
      layout="animated"
      {...props}
    />
  );
}
