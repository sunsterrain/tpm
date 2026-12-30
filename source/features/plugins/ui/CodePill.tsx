import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

/** A short piece of code inside a sentence, on a light grey background. */
export function CodePill({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={joinClassNames(
        "mx-0.5 rounded bg-slate-900/10 px-1 py-0.5 text-xs dark:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}
