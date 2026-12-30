import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConnectorLinkLine({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center flex-1 min-w-0 px-2 text-gray-400 dark:text-gray-500 self-start pt-[28px] sm:pt-[32px]",
        className,
      )}
      {...props}
    />
  );
}
