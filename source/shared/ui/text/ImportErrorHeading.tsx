import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ImportErrorHeading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={joinClassNames("text-lg text-red-500 text-center my-10", className)}
      {...props}
    />
  );
}
