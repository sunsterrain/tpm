import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConnectorArrowStart({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent",
        className,
      )}
      {...props}
    />
  );
}
