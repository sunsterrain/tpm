import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DisclosureGroup({ className, ...props }: ComponentProps<"details">) {
  return <details className={joinClassNames("group no-marker", className)} {...props} />;
}
