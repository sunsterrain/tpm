import type { ComponentProps } from "react";

export function OutlinedPanelSection(props: ComponentProps<"div">) {
  return <div className="rounded-xl border border-slate-200 dark:border-white/10 p-2" {...props} />;
}
