import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PluginToolbarButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "rounded-xl flex items-center justify-center gap-2 transition-colors aspect-square disabled:cursor-default text-slate-900 dark:text-white disabled:text-neutral-400 h-10 focus-visible:outline-slate-900 disabled:bg-transparent hover:bg-slate-900/20 active:bg-slate-900/25",
        className,
      )}
      {...props}
    />
  );
}
