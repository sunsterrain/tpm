import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SpinningRefreshIcon({ className, ...props }: ComponentProps<typeof RefreshIcon>) {
  return <RefreshIcon className={joinClassNames("w-5 h-5 animate-spin", className)} {...props} />;
}
