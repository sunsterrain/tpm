import type { ComponentProps } from "react";

type FormLabelProps = ComponentProps<"label"> & { as?: "div" | "span" | "label" };

/** The bold name of a form field. */
export function FormLabel({ as = "label", ...props }: FormLabelProps) {
  const Tag = as as "label";
  return <Tag className="block text-sm font-semibold text-slate-900 dark:text-white" {...props} />;
}
