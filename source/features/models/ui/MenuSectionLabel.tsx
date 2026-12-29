import type { ComponentProps } from "react";

export function MenuSectionLabel(props: ComponentProps<"div">) {
  return (
    <div
      className="px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide"
      {...props}
    />
  );
}
