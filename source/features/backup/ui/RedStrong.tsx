import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RedStrong({ className, ...props }: ComponentProps<"b">) {
  return <b className={joinClassNames("text-red-500", className)} {...props} />;
}
