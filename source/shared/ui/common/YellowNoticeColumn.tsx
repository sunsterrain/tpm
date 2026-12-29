import type { ComponentProps } from "react";

export function YellowNoticeColumn(props: ComponentProps<"div">) {
  return <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3" {...props} />;
}
