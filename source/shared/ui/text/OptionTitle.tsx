import type { ComponentProps } from "react";

export function OptionTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`text-slate-900 dark:text-white truncate block antialiased text-base ${className ?? ""}`}
      {...props}
    />
  );
}
