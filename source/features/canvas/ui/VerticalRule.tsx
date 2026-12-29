import type { ComponentProps } from "react";

export function VerticalRule(props: ComponentProps<"div">) {
  return <div className="w-[1px] self-stretch bg-gray-300 dark:bg-gray-500" {...props} />;
}
