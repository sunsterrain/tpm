import type { ComponentProps } from "react";

export function FullScreenMessage({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-4 min-h-screen ${className ?? ""}`}
      {...props}
    />
  );
}
