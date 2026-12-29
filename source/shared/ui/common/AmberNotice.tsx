import type { ComponentProps } from "react";

export function AmberNotice(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400"
      {...props}
    />
  );
}
