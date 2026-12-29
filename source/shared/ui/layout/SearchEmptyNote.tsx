import type { ComponentProps } from "react";

export function SearchEmptyNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`p-2 text-center antialiased cursor-default text-slate-600 dark:text-slate-400 ${className ?? ""}`}
      {...props}
    />
  );
}
