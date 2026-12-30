import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConfirmCancelButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "rounded-lg font-medium inline-flex items-center justify-center transition-colors text-sm px-3 py-2 text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 bg-slate-900 dark:bg-white text-white focus-visible:outline-slate-900 dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75",
        className,
      )}
      {...props}
    />
  );
}
