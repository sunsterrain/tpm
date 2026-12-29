import type { ComponentProps } from "react";

export function RelativePaddedHeaderCell(props: ComponentProps<"th">) {
  return <th className="relative px-7" {...props} />;
}
