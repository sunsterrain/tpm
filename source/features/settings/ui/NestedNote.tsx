import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function NestedNote({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("!mt-2 ps-1 ms-12", className)} {...props} />;
}
