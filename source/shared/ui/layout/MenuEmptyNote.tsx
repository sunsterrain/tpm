import type { ComponentProps } from "react";

export function MenuEmptyNote(props: ComponentProps<"div">) {
  return <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-2" {...props} />;
}
