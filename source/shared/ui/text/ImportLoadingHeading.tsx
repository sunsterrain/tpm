import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ImportLoadingHeading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={joinClassNames(
        "text-lg text-center my-10 flex items-center justify-center gap-2",
        className,
      )}
      {...props}
    />
  );
}
