import type { ComponentProps } from "react";

export function PriceStrikeLine(props: ComponentProps<"span">) {
  return (
    <span
      className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200"
      {...props}
    />
  );
}
