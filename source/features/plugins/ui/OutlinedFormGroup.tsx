import type { ComponentProps } from "react";

export function OutlinedFormGroup(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-4"
      {...props}
    />
  );
}
