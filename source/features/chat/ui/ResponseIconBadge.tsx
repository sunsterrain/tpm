import type { ComponentProps } from "react";

export function ResponseIconBadge(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center bg-gray-200 dark:bg-gray-700 h-7 w-7 rounded-full relative justify-center"
      {...props}
    />
  );
}
