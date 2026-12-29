import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import type { MenuTriggerProps } from "../../../shared/ui/MenuTrigger.tsx";

export function FolderMenuTrigger(props: MenuTriggerProps) {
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
