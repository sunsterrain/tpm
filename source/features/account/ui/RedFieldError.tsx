import type { ComponentProps } from "react";

export function RedFieldError(props: ComponentProps<"div">) {
  return <div className="mt-1.5 text-sm text-red-600 dark:text-red-400" {...props} />;
}
