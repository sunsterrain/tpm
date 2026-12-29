import type { ComponentProps } from "react";

export function GrayTableCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={`text-gray-500 text-sm px-3 py-4 ${className ?? ""}`} {...props} />;
}
