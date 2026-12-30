import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ShareFieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label className={joinClassNames("mb-1.5 block text-sm font-medium", className)} {...props} />
  );
}
