import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";

export function FolderMenuTrigger(props) {
  return (
    <MenuTrigger
      layout="rowCenter"
      rounded="md"
      transition="all"
      padding="icon"
      box="square"
      cursor="default"
      {...props}
    />
  );
}
