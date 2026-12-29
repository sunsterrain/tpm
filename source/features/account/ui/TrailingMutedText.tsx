import type { ComponentProps } from "react";

export function TrailingMutedText(props: ComponentProps<"div">) {
  return <div className="me-0.5 text-slate-600 dark:text-slate-400" {...props} />;
}
