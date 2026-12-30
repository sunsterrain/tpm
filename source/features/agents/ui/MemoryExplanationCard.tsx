import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MemoryExplanationCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "rounded-2xl bg-slate-50 p-4 text-base dark:bg-white/5 @[600px]:p-5",
        className,
      )}
      {...props}
    />
  );
}
