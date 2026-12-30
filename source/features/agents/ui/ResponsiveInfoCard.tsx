import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ResponsiveInfoCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "border-slate-200 dark:border-slate-700 p-4 rounded-xl @[380px]:gap-4 @[600px]:p-5 border @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[600px]:block",
        className,
      )}
      {...props}
    />
  );
}
