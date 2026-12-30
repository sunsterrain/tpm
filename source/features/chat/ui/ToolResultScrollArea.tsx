import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ToolResultScrollArea({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("p-4 space-y-3 max-h-80 overflow-auto", className)} {...props} />
  );
}
