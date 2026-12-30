import type { ComponentProps, ElementType } from "react";

import { joinClassNames } from "../utils/joinClassNames.ts";

interface HelpTextProps extends ComponentProps<"p"> {
  as?: ElementType;
}

/** Small grey text that explains the thing next to it. */
export function HelpText({ as: Tag = "p", className, ...props }: HelpTextProps) {
  return (
    <Tag
      className={joinClassNames("text-sm text-slate-600 dark:text-slate-400", className)}
      {...props}
    />
  );
}
