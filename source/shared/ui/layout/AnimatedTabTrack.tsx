import type { ComponentProps } from "react";

export function AnimatedTabTrack({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center relative rounded-xl flex-shrink-0 transition-all ${className ?? ""}`}
      {...props}
    />
  );
}
