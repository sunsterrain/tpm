import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CapitalizedText({ className, ...props }: ComponentProps<"span">) {
  return <span className={joinClassNames("capitalize", className)} {...props} />;
}
