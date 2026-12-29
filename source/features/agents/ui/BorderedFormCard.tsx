import type { ComponentProps } from "react";

export function BorderedFormCard(props: ComponentProps<"div">) {
  return (
    <div
      className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
      {...props}
    />
  );
}
