import type { ComponentProps } from "react";

export function StrongText(props: ComponentProps<"b">) {
  return <b className="text-slate-900 dark:text-white" {...props} />;
}
