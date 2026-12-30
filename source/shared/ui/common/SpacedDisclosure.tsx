import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SpacedDisclosure({ className, ...props }: ComponentProps<"details">) {
  return <details className={joinClassNames("group no-marker space-y-2", className)} {...props} />;
}
