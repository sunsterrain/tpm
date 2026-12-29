import type { ComponentProps } from "react";

export function ToolboxChipList(props: ComponentProps<"dd">) {
  return <dd className="flex min-w-0 flex-wrap gap-1.5" {...props} />;
}
