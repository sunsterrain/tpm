import type { ComponentProps } from "react";

export function CenteredMutedText(props: ComponentProps<"div">) {
  return <div className="text-center text-slate-600 dark:text-slate-400" {...props} />;
}
