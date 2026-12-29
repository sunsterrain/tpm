import type { ComponentProps } from "react";

export function PingingDot(props: ComponentProps<"div">) {
  return <div className="h-2 w-2 rounded-full bg-red-500 animate-ping" {...props} />;
}
