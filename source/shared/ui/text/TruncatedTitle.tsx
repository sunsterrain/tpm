import type { ComponentProps } from "react";

export function TruncatedTitle(props: ComponentProps<"span">) {
  return (
    <span className="text-sm font-semibold text-slate-900 dark:text-white truncate" {...props} />
  );
}
