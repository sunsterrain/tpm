import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function PingingDot({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("h-2 w-2 rounded-full bg-red-500 animate-ping", className)}
      {...props}
    />
  );
}
