import type { ComponentProps } from "react";

export function RelativeHeaderCell(props: ComponentProps<"th">) {
  return <th className="relative py-3.5 ps-3 pe-0" {...props} />;
}
