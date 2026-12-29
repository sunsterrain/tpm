import type { ComponentProps } from "react";

export function MediumSlateParagraph(props: ComponentProps<"p">) {
  return <p className="font-medium text-slate-800 dark:text-slate-100" {...props} />;
}
