import type { ComponentProps } from "react";

export function GrayDot(props: ComponentProps<"div">) {
  return <div className="w-1 h-1 rounded-full bg-gray-400" {...props} />;
}
