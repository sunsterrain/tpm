import type { ComponentProps } from "react";

export function ToolResultScrollArea(props: ComponentProps<"div">) {
  return <div className="p-4 space-y-3 max-h-80 overflow-auto" {...props} />;
}
