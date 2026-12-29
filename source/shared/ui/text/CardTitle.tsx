import type { ComponentProps } from "react";

export function CardTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span className={`truncate text-sm font-medium leading-5 ${className ?? ""}`} {...props} />
  );
}
