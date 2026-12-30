import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PluginTitleHeading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={joinClassNames(
        "min-w-0 text-2xl font-semibold flex items-center justify-start gap-2",
        className,
      )}
      {...props}
    />
  );
}
