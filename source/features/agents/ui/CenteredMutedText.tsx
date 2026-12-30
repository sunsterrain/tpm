import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CenteredMutedText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-center text-slate-600 dark:text-slate-400", className)}
      {...props}
    />
  );
}
