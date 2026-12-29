import type { ComponentProps } from "react";

export function MutedHintRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-start mt-2 gap-1.5 text-xs text-gray-500 dark:text-gray-400"
      {...props}
    />
  );
}
