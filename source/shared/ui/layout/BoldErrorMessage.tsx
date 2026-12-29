import type { ComponentProps } from "react";

export function BoldErrorMessage({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`text-sm font-semibold my-2 text-red-500 ${className ?? ""}`} {...props} />
  );
}
