import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function HintIcon({ className, ...props }: ComponentProps<typeof AlertCircleIcon>) {
  return (
    <AlertCircleIcon
      className={joinClassNames("sm:inline-block hidden w-4 h-4 shrink-0", className)}
      {...props}
    />
  );
}
