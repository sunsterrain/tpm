import { GlobeIcon } from "../../icons/GlobeIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SmallGlobeIcon({ className, ...props }: ComponentProps<typeof GlobeIcon>) {
  return <GlobeIcon className={joinClassNames("h-4 w-4 shrink-0", className)} {...props} />;
}
