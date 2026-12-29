import type { ComponentProps } from "react";

export function GrayCountBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 text-xs font-medium px-1.5 py-0.5 rounded-full ${className ?? ""}`}
      {...props}
    />
  );
}
