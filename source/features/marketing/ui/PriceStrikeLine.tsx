import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PriceStrikeLine({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200",
        className,
      )}
      {...props}
    />
  );
}
