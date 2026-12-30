import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SpacedRule({ className, ...props }: ComponentProps<"hr">) {
  return <hr className={joinClassNames("my-4", className)} {...props} />;
}
