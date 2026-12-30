import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ShrinkableStartBox({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("min-w-0 self-start", className)} {...props} />;
}
