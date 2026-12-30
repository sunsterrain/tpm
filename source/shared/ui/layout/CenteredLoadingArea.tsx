import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CenteredLoadingArea({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("pt-8 pb-8 flex items-center justify-center", className)}
      {...props}
    />
  );
}
