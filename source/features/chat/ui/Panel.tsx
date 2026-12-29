import type { ComponentProps } from "react";

// A rounded, lightly tinted box that groups related settings.
// Every other prop goes to Stack.
export function Panel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`bg-slate-50 dark:bg-white/10 p-4 rounded-xl ${className ?? ""}`} {...props} />
  );
}
