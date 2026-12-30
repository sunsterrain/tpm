import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MenuDotsIcon({ className, ...props }: ComponentProps<typeof MoreVerticalIcon>) {
  return <MoreVerticalIcon className={joinClassNames("w-5 h-5 shrink-0", className)} {...props} />;
}
