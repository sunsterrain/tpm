import type { ComponentProps } from "react";

export function OverlapRow(props: ComponentProps<"div">) {
  return <div className="isolate flex -space-x-3" {...props} />;
}
