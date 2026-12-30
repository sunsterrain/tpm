import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CornerModelIcon({ className, ...props }: ComponentProps<"span">) {
  return <span className={joinClassNames("absolute -bottom-2 -end-2", className)} {...props} />;
}
