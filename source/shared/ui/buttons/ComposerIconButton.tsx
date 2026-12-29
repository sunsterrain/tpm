import { joinClassNames } from "../../utils/joinClassNames.ts";
import type { ComponentProps } from "react";

const hiddenClasses: Record<string, any> = { always: "hidden", onSmallScreens: "hidden sm:flex" };

type ComposerIconButtonProps = Omit<
  ComponentProps<"button">,
  "hidden" | "showsLabel" | "isBusy"
> & {
  hidden?: string;
  showsLabel?: boolean;
  isBusy?: boolean;
};

/** Square icon button in the row under the message box. `showsLabel` widens it for a text label. */
export function ComposerIconButton({
  hidden,
  showsLabel,
  isBusy,
  ...props
}: ComposerIconButtonProps) {
  return (
    <button
      {...props}
      className={joinClassNames(
        hiddenClasses[hidden!],
        "focus-visible:outline-blue-600 w-9 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 shrink-0",
        showsLabel &&
          "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15",
        isBusy !== undefined && (isBusy ? "cursor-default" : "cursor-pointer"),
      )}
    />
  );
}
