import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function LargeAvatarTile({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 rounded-xl overflow-hidden w-[72px] h-[72px] text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
