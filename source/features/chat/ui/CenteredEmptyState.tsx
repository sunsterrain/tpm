import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CenteredEmptyState({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col items-center justify-center gap-2 py-8 text-center",
        className,
      )}
      {...props}
    />
  );
}
