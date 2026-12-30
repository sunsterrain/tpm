import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function EmptyStateSampleCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "bg-white dark:bg-zinc-800 flex items-center gap-2 rounded-xl px-3 py-2.5 border border-gray-100 shadow-sm dark:border-zinc-700",
        className,
      )}
      {...props}
    />
  );
}
