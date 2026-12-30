import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DividedTableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      className={joinClassNames("divide-y divide-slate-100 dark:divide-white/5", className)}
      {...props}
    />
  );
}
