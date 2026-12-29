import type { ComponentProps } from "react";

export function AlertCircleIconSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-red-700 dark:text-red-300 flex items-start gap-2 rounded-lg text-sm px-3 py-2 border border-red-200 bg-red-50 dark:border-red-700/50 dark:bg-red-900/30"
      {...props}
    />
  );
}
