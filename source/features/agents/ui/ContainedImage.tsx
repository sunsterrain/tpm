import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ContainedImage({ className, ...props }: ComponentProps<"img">) {
  return <img className={joinClassNames("h-full w-full object-contain", className)} {...props} />;
}
