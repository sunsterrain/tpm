import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function HairlineSpan({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("block h-px w-full bg-slate-200 dark:bg-white/10", className)}
      {...props}
    />
  );
}
