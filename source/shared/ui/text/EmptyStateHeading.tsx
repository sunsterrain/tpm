import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function EmptyStateHeading({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={joinClassNames("text-xl font-bold text-gray-800 dark:text-white mb-2", className)}
      {...props}
    />
  );
}
