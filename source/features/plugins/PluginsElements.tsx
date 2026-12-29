import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

export function SearchExpandButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900/10 dark:hover:bg-white/10 rounded-xl transition-colors shrink-0 h-11 w-11 focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}
