import { MenuTrigger, type MenuTriggerProps } from "../MenuTrigger.tsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function BulkActionsTrigger({ className, ...props }: MenuTriggerProps) {
  return (
    <MenuTrigger
      className={joinClassNames(
        "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 inline-flex items-center text-slate-900 dark:text-white rounded-xl gap-2 w-full p-2 whitespace-nowrap truncate disabled:cursor-default bg-slate-100 group focus-visible:outline-blue-600 py-2.5 justify-between dark:bg-white/20",
        className,
      )}
      {...props}
    />
  );
}
