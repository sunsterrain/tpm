import { ShieldIcon } from "../../../shared/icons/ShieldIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TrustShieldIcon({ className, ...props }: ComponentProps<typeof ShieldIcon>) {
  return (
    <ShieldIcon
      className={joinClassNames(
        "mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
