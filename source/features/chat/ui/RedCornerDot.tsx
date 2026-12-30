import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RedCornerDot({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "w-2 h-2 rounded-full absolute bg-red-500 bottom-0 end-0",
        className,
      )}
      {...props}
    />
  );
}
