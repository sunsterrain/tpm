import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function WrappingBaselineRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("flex items-baseline gap-2 flex-wrap", className)} {...props} />
  );
}
