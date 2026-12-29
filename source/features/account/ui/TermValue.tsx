import type { ComponentProps } from "react";

export function TermValue(props: ComponentProps<"dd">) {
  return <dd className="text-slate-600 dark:text-slate-400" {...props} />;
}
