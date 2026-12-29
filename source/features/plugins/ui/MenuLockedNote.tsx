import type { ComponentProps } from "react";

export function MenuLockedNote(props: ComponentProps<"div">) {
  return <div className="p-2 text-sm font-semibold text-gray-600 dark:text-slate-400" {...props} />;
}
