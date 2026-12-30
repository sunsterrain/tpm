import { MenuTrigger, type MenuTriggerProps } from "../MenuTrigger.tsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function HeaderMenuTrigger({ className, ...props }: MenuTriggerProps) {
  return (
    <MenuTrigger
      className={joinClassNames(
        "inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg transition-colors p-2 cursor-default focus-visible:outline-offset-2 gap-x-1.5",
        className,
      )}
      {...props}
    />
  );
}
