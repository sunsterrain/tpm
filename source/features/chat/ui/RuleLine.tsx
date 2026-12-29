import type { ComponentProps } from "react";

export function RuleLine(props: ComponentProps<"div">) {
  return <div className="border-t flex-grow border-slate-200 dark:border-slate-700" {...props} />;
}
