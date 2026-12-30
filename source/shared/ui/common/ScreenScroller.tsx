import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ScreenScroller({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("h-screen overflow-y-auto", className)} {...props} />;
}
