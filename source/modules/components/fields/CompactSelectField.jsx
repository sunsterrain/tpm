import { SelectField } from "../ui/SelectField.jsx";

export function CompactSelectField(props) {
  return (
    <SelectField
      variant="ringGray"
      scale="selectCompact"
      rounded="md"
      layout="borderless"
      {...props}
    />
  );
}
