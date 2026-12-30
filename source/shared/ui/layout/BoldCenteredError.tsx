import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function BoldCenteredError({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-sm font-semibold text-red-500 text-center", className)}
      {...props}
    />
  );
}
