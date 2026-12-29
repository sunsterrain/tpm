import type { ComponentProps } from "react";

export function WideScreenPlaceholder({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`hidden items-center justify-center gap-2 w-full mx-auto ${className ?? ""}`}
      {...props}
    />
  );
}
