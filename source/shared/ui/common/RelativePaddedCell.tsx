import type { ComponentProps } from "react";

export function RelativePaddedCell(props: ComponentProps<"td">) {
  return <td className="relative px-7" {...props} />;
}
