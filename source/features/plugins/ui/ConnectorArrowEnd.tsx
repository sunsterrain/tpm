import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConnectorArrowEnd({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent",
        className,
      )}
      {...props}
    />
  );
}
