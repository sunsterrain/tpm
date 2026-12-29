import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuTrigger, type MenuTriggerProps } from "../../../shared/ui/MenuTrigger.tsx";

export function FolderMenuTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      {...props}
      className={joinClassNames(
        "flex items-center justify-center rounded-md transition-all p-1 aspect-square cursor-default",
        props.className,
      )}
    />
  );
}
