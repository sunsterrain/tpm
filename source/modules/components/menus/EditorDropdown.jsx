import { Dropdown } from "../ui/Dropdown.jsx";

export function EditorDropdown(props) {
  return (
    <Dropdown
      position="relative"
      layout="row"
      align="start"
      pushEnd
      layer="10"
      {...props}
    />
  );
}
