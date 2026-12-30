import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TableHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return (
    <th className={joinClassNames("py-2 px-4 text-start font-semibold", className)} {...props} />
  );
}
