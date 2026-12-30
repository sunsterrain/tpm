import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CenteredDialogText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("max-w-xl mx-auto text-center text-sm", className)} {...props} />
  );
}
