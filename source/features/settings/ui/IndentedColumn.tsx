import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function IndentedColumn({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("ps-12 ms-1 space-y-1", className)} {...props} />;
}
