import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function PinnedMessageButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      {...props}
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg font-semibold inline-flex items-center justify-center transition-all text-xs h-9 w-9 focus-visible:outline-offset-2 group",
        props.className,
      )}
    />
  );
}
