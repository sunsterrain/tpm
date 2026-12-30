import { PlusIcon } from "../../icons/PlusIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SmallPlusIcon({ className, ...props }: ComponentProps<typeof PlusIcon>) {
  return <PlusIcon className={joinClassNames("w-4 h-4 shrink-0", className)} {...props} />;
}
