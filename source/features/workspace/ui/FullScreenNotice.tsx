import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function FullScreenNotice({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col items-center justify-center gap-4 p-6 bg-gray-100 min-h-screen",
        className,
      )}
      {...props}
    />
  );
}
