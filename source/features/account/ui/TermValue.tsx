import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TermValue({ className, ...props }: ComponentProps<"dd">) {
  return (
    <dd className={joinClassNames("text-slate-600 dark:text-slate-400", className)} {...props} />
  );
}
