import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PinnedIcon({ className, ...props }: ComponentProps<typeof PinFilledIcon>) {
  return (
    <PinFilledIcon className={joinClassNames("w-[18px] h-[18px] shrink-0", className)} {...props} />
  );
}
