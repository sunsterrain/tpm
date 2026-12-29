import type { ComponentProps } from "react";

export function ConnectorDeviceTile({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`h-14 w-14 flex items-center justify-center p-3 rounded-lg border flex-shrink-0 sm:w-16 sm:h-16 ${className ?? ""}`}
      {...props}
    />
  );
}
