import type { ComponentProps } from "react";

export function GrowingTextColumn({ className, ...props }: ComponentProps<"span">) {
  return <span className={`min-w-0 flex-1 flex flex-col ${className ?? ""}`} {...props} />;
}
