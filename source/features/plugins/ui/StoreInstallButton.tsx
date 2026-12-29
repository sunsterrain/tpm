import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function StoreInstallButton(props: ButtonProps) {
  return (
    <Button
      variant="toolbar"
      {...props}
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-lg font-semibold flex items-center justify-center gap-2 text-sm px-3 border border-slate-400 dark:border-slate-600 h-9 dark:text-white",
        props.className,
      )}
    />
  );
}
