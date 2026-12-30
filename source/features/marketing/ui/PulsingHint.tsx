import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PulsingHint({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("animate-pulse font-normal text-slate-500", className)}
      {...props}
    />
  );
}
