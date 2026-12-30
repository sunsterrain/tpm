import type { ComponentProps } from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallLoadingSpinner({ className, ...props }: ComponentProps<"svg">) {
  return <LoadingSpinner className={joinClassNames("w-4 h-4 shrink-0", className)} {...props} />;
}
