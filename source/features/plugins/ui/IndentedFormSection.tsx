import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function IndentedFormSection({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("ps-7 pe-2 pt-2 pb-2 space-y-4", className)} {...props} />;
}
