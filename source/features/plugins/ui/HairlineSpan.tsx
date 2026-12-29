import type { ComponentProps } from "react";

export function HairlineSpan(props: ComponentProps<"span">) {
  return <span className="block h-px w-full bg-slate-200 dark:bg-white/10" {...props} />;
}
