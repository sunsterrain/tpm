import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

export function HighlightableTableRow({
  selected,
  ...props
}: Omit<ComponentProps<"tr">, "selected"> & { selected: boolean }) {
  return (
    <tr
      className={joinClassNames(
        "transition-all cursor-pointer",
        selected
          ? "bg-slate-900/10 dark:bg-white/10"
          : "hover:bg-slate-900/5 dark:hover:bg-white/5",
      )}
      {...props}
    />
  );
}
