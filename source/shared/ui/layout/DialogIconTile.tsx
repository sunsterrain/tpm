import type { ComponentProps } from "react";

export function DialogIconTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 h-10 w-10 flex items-center justify-center rounded-xl flex-shrink-0"
      {...props}
    />
  );
}
