import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallTrashIcon({ className, ...props }: ComponentProps<typeof TrashIcon>) {
  return <TrashIcon className={joinClassNames("w-4 h-4 shrink-0", className)} {...props} />;
}
