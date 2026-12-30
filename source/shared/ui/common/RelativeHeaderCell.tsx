import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function RelativeHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return <th className={joinClassNames("relative py-3.5 ps-3 pe-0", className)} {...props} />;
}
