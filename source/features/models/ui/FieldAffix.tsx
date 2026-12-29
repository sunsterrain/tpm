import type { ComponentProps } from "react";

export function FieldAffix({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center absolute inset-y-0 pointer-events-none ${className ?? ""}`}
      {...props}
    />
  );
}
