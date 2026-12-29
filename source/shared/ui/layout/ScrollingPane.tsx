import type { ComponentProps } from "react";

export function ScrollingPane({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex-1 overflow-y-auto min-h-0 custom-scrollbar ${className ?? ""}`}
      {...props}
    />
  );
}
