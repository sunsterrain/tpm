import type { ComponentProps } from "react";

export function TabCornerDot({ className, ...props }: ComponentProps<"span">) {
  return (
    <span className={`h-2 w-2 rounded-full absolute end-0 top-4 ${className ?? ""}`} {...props} />
  );
}
