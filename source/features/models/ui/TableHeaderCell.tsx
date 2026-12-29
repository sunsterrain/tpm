import type { ComponentProps } from "react";

export function TableHeaderCell(props: ComponentProps<"th">) {
  return <th className="py-2 px-4 text-start font-semibold" {...props} />;
}
