import type { ComponentProps } from "react";

export function InlineCode(props: ComponentProps<"code">) {
  return (
    <code
      className="text-xs bg-gray-200 dark:bg-zinc-900 text-gray-700 dark:text-gray-200"
      {...props}
    />
  );
}
