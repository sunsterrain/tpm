import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function OverlapRow({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("isolate flex -space-x-3", className)} {...props} />;
}
