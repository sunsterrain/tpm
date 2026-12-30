import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DarkIconBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg",
        className,
      )}
      {...props}
    />
  );
}
