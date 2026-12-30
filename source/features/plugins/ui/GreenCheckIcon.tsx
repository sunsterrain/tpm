import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GreenCheckIcon({ className, ...props }: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className={joinClassNames("w-4 h-4 text-green-500", className)} {...props} />;
}
