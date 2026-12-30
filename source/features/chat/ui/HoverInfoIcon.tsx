import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function HoverInfoIcon({ className, ...props }: ComponentProps<typeof InfoCircleIcon>) {
  return (
    <InfoCircleIcon
      className={joinClassNames(
        "hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100",
        className,
      )}
      {...props}
    />
  );
}
