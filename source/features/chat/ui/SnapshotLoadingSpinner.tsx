import type { ComponentProps } from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SnapshotLoadingSpinner({ className, ...props }: ComponentProps<"svg">) {
  return (
    <LoadingSpinner className={joinClassNames("w-6 h-6 text-slate-500", className)} {...props} />
  );
}
