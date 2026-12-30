import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function RelativePaddedCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={joinClassNames("relative px-7", className)} {...props} />;
}
