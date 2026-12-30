import { Button, type ButtonProps } from "../Button.tsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function PopoverItemButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "block w-full cursor-pointer truncate rounded-md px-2 py-1 text-start text-xs leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}
