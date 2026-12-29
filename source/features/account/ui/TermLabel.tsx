import type { ComponentProps } from "react";

export function TermLabel(props: ComponentProps<"dt">) {
  return <dt className="font-medium text-slate-900 dark:text-white" {...props} />;
}
