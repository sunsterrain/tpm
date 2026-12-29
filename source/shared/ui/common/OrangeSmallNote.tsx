import type { ComponentProps } from "react";

export function OrangeSmallNote(props: ComponentProps<"div">) {
  return <div className="text-xs text-orange-600 dark:text-orange-500" {...props} />;
}
