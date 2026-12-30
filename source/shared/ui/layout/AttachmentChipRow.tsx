import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function AttachmentChipRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("flex items-center justify-start gap-2 flex-wrap mt-2", className)}
      {...props}
    />
  );
}
