import type { ComponentProps } from "react";

export function ResponsiveFormRow(props: ComponentProps<"div">) {
  return <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3" {...props} />;
}
