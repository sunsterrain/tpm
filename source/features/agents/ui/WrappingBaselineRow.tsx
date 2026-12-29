import type { ComponentProps } from "react";

export function WrappingBaselineRow(props: ComponentProps<"div">) {
  return <div className="flex items-baseline gap-2 flex-wrap" {...props} />;
}
