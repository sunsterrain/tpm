import type { ComponentProps } from "react";

export function PaddedCellCompact(props: ComponentProps<"td">) {
  return <td className="px-3 py-2" {...props} />;
}
