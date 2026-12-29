import type { ComponentProps } from "react";

export function AttachmentNameLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-gray-500 dark:text-gray-400 ${className ?? ""}`}
      {...props}
    />
  );
}
