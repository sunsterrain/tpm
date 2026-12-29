import type { ComponentProps } from "react";

export function ProseBlock(props: ComponentProps<"div">) {
  return <div className="prose prose-sm dark:prose-invert" {...props} />;
}
