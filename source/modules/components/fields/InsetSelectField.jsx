import { SelectField } from "../ui/SelectField.jsx";

export function InsetSelectField(props) {
  return (
    <SelectField
      variant="insetSelect"
      scale="selectTall"
      rounded="lg"
      layout="plain"
      {...props}
    />
  );
}
