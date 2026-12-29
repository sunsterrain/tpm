import type { ComponentProps } from "react";

export function SelectedOptionMark(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center text-blue-600 absolute inset-y-0 pe-2 end-0 dark:text-blue-500"
      {...props}
    />
  );
}
