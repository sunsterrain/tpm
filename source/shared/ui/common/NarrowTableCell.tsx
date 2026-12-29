import type { ComponentProps } from "react";

export function NarrowTableCell(props: ComponentProps<"td">) {
  return <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]" {...props} />;
}
