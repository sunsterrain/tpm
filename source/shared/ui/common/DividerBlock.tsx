import type { ComponentProps } from "react";

export function DividerBlock(props: ComponentProps<"div">) {
  return <div className="my-2 border-t border-slate-200 dark:border-slate-700" {...props} />;
}
