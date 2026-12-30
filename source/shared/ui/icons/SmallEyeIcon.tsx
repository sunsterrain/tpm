import { EyeIcon } from "../../icons/EyeIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SmallEyeIcon({ className, ...props }: ComponentProps<typeof EyeIcon>) {
  return <EyeIcon className={joinClassNames("w-4 h-4 shrink-0", className)} {...props} />;
}
