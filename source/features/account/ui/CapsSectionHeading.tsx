import type { ComponentProps } from "react";

export function CapsSectionHeading(props: ComponentProps<"h4">) {
  return (
    <h4
      className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2"
      {...props}
    />
  );
}
