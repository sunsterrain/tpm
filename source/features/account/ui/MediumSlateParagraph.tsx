import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MediumSlateParagraph({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames("font-medium text-slate-800 dark:text-slate-100", className)}
      {...props}
    />
  );
}
