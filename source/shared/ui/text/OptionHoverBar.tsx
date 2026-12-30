import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

/** Rounded bar behind an option, filled while the option has focus. */
export function OptionHoverBar({
  highlighted,
  className,
  ...props
}: Omit<ComponentProps<"span">, "highlighted"> & { highlighted?: boolean }) {
  return (
    <span
      className={joinClassNames(
        `group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 flex items-center rounded-xl absolute w-full inset-y-0 pe-2 end-0 -z-0 ${highlighted ? "bg-slate-900/10 dark:bg-white/20" : ""}`,
        className,
      )}
      {...props}
    />
  );
}
