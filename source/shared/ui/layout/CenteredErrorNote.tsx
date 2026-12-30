import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CenteredErrorNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-sm text-center text-red-500 my-4", className)}
      {...props}
    />
  );
}
