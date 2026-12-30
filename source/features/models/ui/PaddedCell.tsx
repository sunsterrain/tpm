import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PaddedCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={joinClassNames("py-2 px-4", className)} {...props} />;
}
