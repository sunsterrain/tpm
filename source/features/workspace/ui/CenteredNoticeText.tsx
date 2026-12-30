import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CenteredNoticeText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "font-medium text-center text-gray-700 max-w-md mx-auto",
        className,
      )}
      {...props}
    />
  );
}
