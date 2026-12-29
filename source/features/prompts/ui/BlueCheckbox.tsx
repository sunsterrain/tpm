import type { ComponentProps } from "react";

export function BlueCheckbox(props: ComponentProps<"input">) {
  return (
    <input
      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 me-2"
      {...props}
    />
  );
}
