import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DetailsEmptyNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center",
        className,
      )}
      {...props}
    />
  );
}
