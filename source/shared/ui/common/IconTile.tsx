import type { ComponentProps } from "react";

export function IconTile(props: ComponentProps<"div">) {
  return (
    <div
      className="w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden"
      {...props}
    />
  );
}
