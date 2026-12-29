import type { ComponentProps } from "react";

export function SearchBarFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center antialiased rounded-xl relative h-11 ${className ?? ""}`}
      {...props}
    />
  );
}
