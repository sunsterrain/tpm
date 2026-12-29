import type { ComponentProps } from "react";

export function StoreEmptyNote(props: ComponentProps<"div">) {
  return <div className="text-sm text-slate-500 dark:text-slate-400 p-2 text-center" {...props} />;
}
