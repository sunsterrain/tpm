import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CoverImage({ className, ...props }: ComponentProps<"img">) {
  return <img className={joinClassNames("w-full h-full object-cover", className)} {...props} />;
}
