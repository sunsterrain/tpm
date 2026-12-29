import type { ComponentProps } from "react";

export function PaddedCell(props: ComponentProps<"td">) {
  return <td className="py-2 px-4" {...props} />;
}
