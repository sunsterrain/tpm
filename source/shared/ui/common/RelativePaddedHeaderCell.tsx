import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function RelativePaddedHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return <th className={joinClassNames("relative px-7", className)} {...props} />;
}
