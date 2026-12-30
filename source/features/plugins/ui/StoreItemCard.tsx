import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StoreItemCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center p-4 gap-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}
