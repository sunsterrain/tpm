import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GrayDot({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("w-1 h-1 rounded-full bg-gray-400", className)} {...props} />
  );
}
