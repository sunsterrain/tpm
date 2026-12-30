import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function VerticalRule({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("w-[1px] self-stretch bg-gray-300 dark:bg-gray-500", className)}
      {...props}
    />
  );
}
