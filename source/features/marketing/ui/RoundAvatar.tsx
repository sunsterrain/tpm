import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RoundAvatar({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("block w-7 h-7 rounded-full overflow-hidden", className)}
      {...props}
    />
  );
}
