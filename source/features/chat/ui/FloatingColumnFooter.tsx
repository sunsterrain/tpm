import type { ComponentProps } from "react";

export function FloatingColumnFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={`px-4 z-30 transition-all duration-300 ${className ?? ""}`} {...props} />;
}
