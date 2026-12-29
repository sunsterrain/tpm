import type { ComponentProps } from "react";

export function PingRing({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`inline-flex rounded-full absolute w-full opacity-75 animate-ping h-full ${className ?? ""}`}
      {...props}
    />
  );
}
