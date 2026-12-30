import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function LoadingOverlay({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center justify-center w-full absolute h-full top-0 start-0",
        className,
      )}
      {...props}
    />
  );
}
