import type { ComponentProps } from "react";

export function CodeOutput(props: ComponentProps<"pre">) {
  return (
    <pre
      className="text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]"
      {...props}
    />
  );
}
