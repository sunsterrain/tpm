import type { ComponentProps } from "react";

export function ToggleKnob({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`rounded-full inline-block transition-all pointer-events-none ${className ?? ""}`}
      {...props}
    />
  );
}
