import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ToolboxChipList({ className, ...props }: ComponentProps<"dd">) {
  return <dd className={joinClassNames("flex min-w-0 flex-wrap gap-1.5", className)} {...props} />;
}
