import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PaddedCellCompact({ className, ...props }: ComponentProps<"td">) {
  return <td className={joinClassNames("px-3 py-2", className)} {...props} />;
}
