import type { ComponentProps } from "react";

export function GuideIconLink(props: ComponentProps<"a">) {
  return (
    <a
      className="text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 shrink-0 transition-colors"
      {...props}
    />
  );
}
