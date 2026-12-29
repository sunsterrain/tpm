import type { ComponentProps } from "react";

export function TinyGroupCaption(props: ComponentProps<"p">) {
  return (
    <p
      className="text-slate-500 dark:text-slate-400 font-medium text-[10px] tracking-tight"
      {...props}
    />
  );
}
