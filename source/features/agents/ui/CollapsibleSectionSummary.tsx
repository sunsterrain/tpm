import type { ComponentProps } from "react";

export function CollapsibleSectionSummary({ className, ...props }: ComponentProps<"summary">) {
  return (
    <summary
      className={`flex items-center hover:bg-gray-200 dark:hover:bg-gray-800 font-bold gap-1 rounded-md px-2 py-2 w-full transition-all cursor-default [&[data-state=open]>svg]:rotate-90 ${className ?? ""}`}
      {...props}
    />
  );
}
