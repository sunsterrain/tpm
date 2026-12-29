import type { ComponentProps } from "react";

export function StartBorderedBlock(props: ComponentProps<"div">) {
  return <div className="ps-4 border-s-2 dark:border-zinc-600" {...props} />;
}
