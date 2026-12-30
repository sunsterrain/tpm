import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function AccentIconBadge({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("p-1.5 rounded-full text-white bg-blue-600 h-fit", className)}
      {...props}
    />
  );
}
