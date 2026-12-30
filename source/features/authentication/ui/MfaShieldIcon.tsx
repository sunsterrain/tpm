import { ShieldIcon } from "../../../shared/icons/ShieldIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MfaShieldIcon({ className, ...props }: ComponentProps<typeof ShieldIcon>) {
  return (
    <ShieldIcon
      className={joinClassNames("mb-3 h-6 w-6 text-slate-500 dark:text-slate-400", className)}
      {...props}
    />
  );
}
