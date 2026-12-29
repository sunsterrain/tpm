import type { ComponentProps } from "react";

export function TableRowCheckbox(props: ComponentProps<"input">) {
  return (
    <input
      className="absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
      {...props}
    />
  );
}
