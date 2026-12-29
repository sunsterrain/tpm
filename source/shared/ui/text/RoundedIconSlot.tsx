import type { ComponentProps } from "react";

export function RoundedIconSlot({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex items-center h-8 w-8 shrink-0 rounded-lg justify-center ${className ?? ""}`}
      {...props}
    />
  );
}
