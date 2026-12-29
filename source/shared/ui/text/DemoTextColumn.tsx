import type { ComponentProps } from "react";

export function DemoTextColumn({ className, ...props }: ComponentProps<"span">) {
  return <span className={`flex flex-col gap-2 w-full ${className ?? ""}`} {...props} />;
}
