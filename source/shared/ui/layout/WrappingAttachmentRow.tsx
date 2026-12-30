import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function WrappingAttachmentRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("flex flex-wrap items-center justify-start gap-2 mb-2", className)}
      {...props}
    />
  );
}
