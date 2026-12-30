import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CoverAvatarImage({ className, ...props }: ComponentProps<"img">) {
  return (
    <img
      className={joinClassNames("w-full h-full object-cover error-fallback-gray", className)}
      {...props}
    />
  );
}
