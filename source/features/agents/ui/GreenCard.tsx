import type { ComponentProps } from "react";

export function GreenCard(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4"
      {...props}
    />
  );
}
