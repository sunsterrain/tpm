import type { ComponentProps } from "react";

export function DividedTableBody(props: ComponentProps<"tbody">) {
  return <tbody className="divide-y divide-slate-100 dark:divide-white/5" {...props} />;
}
