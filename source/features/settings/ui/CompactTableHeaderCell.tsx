import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CompactTableHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return (
    <th className={joinClassNames("px-3 py-2 text-start font-medium", className)} {...props} />
  );
}
