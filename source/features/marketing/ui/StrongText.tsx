import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StrongText({ className, ...props }: ComponentProps<"b">) {
  return <b className={joinClassNames("text-slate-900 dark:text-white", className)} {...props} />;
}
