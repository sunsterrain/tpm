import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuTrigger, type MenuTriggerProps } from "../MenuTrigger.tsx";

export function MoreActionsTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="toolbar"
      {...props}
      className={joinClassNames(
        "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 flex items-center justify-center rounded-xl transition-colors aspect-square h-11",
        props.className,
      )}
    />
  );
}
