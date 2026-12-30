import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function AccountMenuSection({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("text-sm text-start pt-1 pb-1", className)} {...props} />;
}
