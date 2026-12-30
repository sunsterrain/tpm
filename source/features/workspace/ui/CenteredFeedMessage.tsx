import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CenteredFeedMessage({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col items-center justify-center flex-1 text-center px-6",
        className,
      )}
      {...props}
    />
  );
}
