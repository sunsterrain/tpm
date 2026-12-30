import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DividedTable({ className, ...props }: ComponentProps<"table">) {
  return (
    <table
      className={joinClassNames(
        "w-full min-w-[540px] divide-y divide-slate-900/10 dark:divide-white/10",
        className,
      )}
      {...props}
    />
  );
}
