import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MobileOnlyText({ className, ...props }: ComponentProps<"span">) {
  return <span className={joinClassNames("sm:hidden", className)} {...props} />;
}
