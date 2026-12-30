import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function UnpinnedIcon({ className, ...props }: ComponentProps<typeof PinOutlineIcon>) {
  return (
    <PinOutlineIcon
      className={joinClassNames("w-[18px] h-[18px] shrink-0", className)}
      {...props}
    />
  );
}
