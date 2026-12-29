import type { ComponentProps } from "react";

export function ThinkingSummary({ className, ...props }: ComponentProps<"summary">) {
  return (
    <summary
      className={`inline-flex items-center text-gray-500 gap-1 italic cursor-pointer ${className ?? ""}`}
      {...props}
    />
  );
}
