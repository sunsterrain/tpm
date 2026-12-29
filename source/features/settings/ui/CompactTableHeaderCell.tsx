import type { ComponentProps } from "react";

export function CompactTableHeaderCell(props: ComponentProps<"th">) {
  return <th className="px-3 py-2 text-start font-medium" {...props} />;
}
