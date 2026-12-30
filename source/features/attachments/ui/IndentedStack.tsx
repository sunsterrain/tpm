import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function IndentedStack({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("ms-9 space-y-2", className)} {...props} />;
}
