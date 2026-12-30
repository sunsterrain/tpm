import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TermLabel({ className, ...props }: ComponentProps<"dt">) {
  return (
    <dt
      className={joinClassNames("font-medium text-slate-900 dark:text-white", className)}
      {...props}
    />
  );
}
