import type { ComponentProps } from "react";

export function SmallIconSlot({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex items-center h-4 w-4 justify-center flex-shrink-0 ${className ?? ""}`}
      {...props}
    />
  );
}
