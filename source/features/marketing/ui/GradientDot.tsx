import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GradientDot({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "h-2 w-2 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]",
        className,
      )}
      {...props}
    />
  );
}
