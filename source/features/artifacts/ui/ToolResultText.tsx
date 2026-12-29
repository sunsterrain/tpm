import type { ComponentProps } from "react";

export function ToolResultText({ className, ...props }: ComponentProps<"pre">) {
  return (
    <pre
      className={`whitespace-pre-wrap break-words text-xs rounded-md overflow-x-auto p-2 ${className ?? ""}`}
      {...props}
    />
  );
}
