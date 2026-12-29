import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import type { DropdownProps } from "../../../shared/ui/Dropdown.tsx";

export function EditorDropdown(props: DropdownProps) {
  return <Dropdown position="relative" layout="row" align="start" pushEnd layer="10" {...props} />;
}
